import { db } from './src/lib/db';

async function testPaymentsData() {
  try {
    console.log('Testing payments data...');
    
    // Test payments API directly
    const userId = 'cmgz9e44a0000sz3r4o92ytdf';
    const userProjects = await db.project.findMany({
      where: { userId },
      select: { id: true, name: true }
    });
    
    console.log('User projects:', userProjects);
    
    const payments = await db.payment.findMany({
      where: {
        projectId: { in: userProjects.map(p => p.id) }
      },
      include: {
        project: {
          select: { name: true }
        }
      },
      orderBy: { createdAt: 'desc' }
    });
    
    console.log('Payments found:', payments.length);
    console.log('First payment:', payments[0]);
    
  } catch (error) {
    console.error('Database test error:', error);
  } finally {
    await db.$disconnect();
  }
}

testPaymentsData();