import { Redis } from '@upstash/redis';
import { NextResponse, NextRequest } from 'next/server';

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

export async function GET(req: NextRequest) {
  try {
    // Key baru sesuai permintaan
    const quotaKey = 'kuota_sundae';
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0] || '127.0.0.1';
    const claimKey = `user_claimed_sundae:${ip}`;

    // 1. Cek apakah IP ini sudah pernah klaim
    const hasClaimed = await redis.get(claimKey);

    // 2. Jika sudah pernah klaim, kembalikan status 'already'
    // Kita set remaining ke angka yang tinggi (misal 99) agar UI tidak menunjukkan 'soldout'
    if (hasClaimed) {
      return NextResponse.json({
        success: false,
        already: true,
        remaining: 99 
      });
    }

    // 3. Jika belum klaim, catat IP ke Redis (masa berlaku 24 jam)
    // Kita tidak mengurangi kuota di sini agar tetap "unlimited"
    await redis.set(claimKey, "true", { ex: 86400 });

    return NextResponse.json({
      success: true,
      already: false,
      remaining: 99 // Tetap tampilkan angka agar UI 'success' terpicu
    });

  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, remaining: 0 }, { status: 500 });
  }
}