import { SetMetadata } from '@nestjs/common';

export const NOT_A_DEMO_WRITE_KEY = 'notADemoWrite';

/** For a handler that needs a write permission, saves nothing and has its own limit. */
export const NotADemoWrite = () => SetMetadata(NOT_A_DEMO_WRITE_KEY, true);
