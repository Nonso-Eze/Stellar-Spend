/**
 * Allbridge SDK Extension Methods
 * 
 * This module provides extension methods for the Allbridge Core SDK
 * to simplify common operations like fee calculation and status polling.
 */

import type { BridgeStatus } from '../types';

/**
 * Get both native and stablecoin gas fee options for UI display
 * 
 * @param sdk - Allbridge Core SDK instance
 * @param sourceToken - Source chain token info
 * @param destinationToken - Destination chain token info
 * @returns Object with both fee options in int and float formats
 */
export async function getAllbridgeGasFeeOptions(
  sdk: any,
  sourceToken: any,
  destinationToken: any
): Promise<{
  native: { int: string; float: string };
  stablecoin: { int: string; float: string };
}> {
  const { Messenger, FeePaymentMethod, AmountFormat } = await import('@allbridge/bridge-core-sdk');
  
  try {
    const feeOptions = await sdk.getGasFeeOptions(
      sourceToken,
      destinationToken,
      Messenger.ALLBRIDGE
    );

    // Get native fee in both formats
    const nativeInt = feeOptions[FeePaymentMethod.WITH_NATIVE_CURRENCY]?.[AmountFormat.INT] || '0';
    const nativeFloat = feeOptions[FeePaymentMethod.WITH_NATIVE_CURRENCY]?.[AmountFormat.FLOAT] || '0';

    // Get stablecoin fee in both formats
    const stablecoinInt = feeOptions[FeePaymentMethod.WITH_STABLECOIN]?.[AmountFormat.INT] || '0';
    const stablecoinFloat = feeOptions[FeePaymentMethod.WITH_STABLECOIN]?.[AmountFormat.FLOAT] || '0';

    return {
      native: {
        int: nativeInt,
        float: nativeFloat,
      },
      stablecoin: {
        int: stablecoinInt,
        float: stablecoinFloat,
      },
    };
  } catch (error) {
    // Return default values on error
    return {
      native: { int: '0', float: '0' },
      stablecoin: { int: '0', float: '0' },
    };
  }
}
