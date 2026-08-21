import { authGuard } from './auth-guard';

describe('AuthGuard', () => {
  let guard: any;

  beforeEach(() => {
    guard = authGuard;
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });
});
