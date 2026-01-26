import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private readonly prisma: PrismaService) {}

  async getData(userId: number) {
    const [totalProducts, totalSales, revenueResult, lowStockProducts] =
      await this.prisma.$transaction([
        // Total products
        this.prisma.product.count({
          where: { userId },
        }),

        // Total sales count
        this.prisma.sale.count({
          where: { userId },
        }),

        // Total revenue
        this.prisma.sale.aggregate({
          where: { userId },
          _sum: { total: true },
        }),

        // Low stock products (less than 5)
        this.prisma.product.findMany({
          where: {
            userId,
            stockQuantity: { lt: 5 },
          },
          select: {
            id: true,
            name: true,
            stockQuantity: true,
          },
        }),
      ]);

    return {
      totalProducts,
      totalSales,
      totalRevenue: revenueResult._sum.total || 0,
      lowStockProducts,
    };
  }
}
