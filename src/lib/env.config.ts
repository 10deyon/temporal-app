import * as dotenv from 'dotenv';

dotenv.config();

const configuration = () => ({
  APP: {
    TEMPORAL_ADDRESS: process.env.TEMPORAL_ADDRESS,
  },
});

export const CONFIGURATION = configuration();
