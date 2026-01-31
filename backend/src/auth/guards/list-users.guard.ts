import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { UserRole } from '@prisma/client';

/**
 * Allows GET /users for ADMIN always, or for any authenticated user when
 * listing only by role=DOCTOR (e.g. for doctor dropdown when booking).
 */
@Injectable()
export class ListUsersGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const { user } = request;
    const roleParam = request.query?.role;

    if (!user) return false;

    // Admin can always list users
    if (user.role === UserRole.ADMIN) return true;

    // Non-admin: allow only when listing doctors (for booking dropdown etc.)
    if (roleParam === UserRole.DOCTOR || roleParam === 'DOCTOR') return true;

    return false;
  }
}
