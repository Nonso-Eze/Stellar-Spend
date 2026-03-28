/**
 * Allbridge SDK Extension Methods
 * 
 * This module provides extension methods for the Allbridge Core SDK
 * to simplify common operations like fee calculation and status polling.
 */

import type { BridgeStatus } from '../types';

/**
 * Get gas fee for bridge transaction, preferring stablecoin payment method
 * 
 * @param sdk - Allbridge Core SDK instance
 * @param sourceToken - Source chain token info
 * @param destinationToken - Destination chain token info
 * @returns Object with gasAmount and feeTokenAmount (unused fee is "0")
 */
export async function getAllbridgeGasFee(
  sdk: any,
  sourceToken: any,
  destinationToken: any
): Promise<{ gasAmount: string; feeTokenAmount: string }> {
  const { Messenger, FeePaymentMethod } = await import('@allbridge/bridge-core-sdk');
  
  const feeOptions = await sdk.getGasFeeOptions(
    sourceToken,
    destinationToken,
    Messenger.ALLBRIDGE
  );

  // Prefer stablecoin fee (no extra XLM needed)
  if (feeOptions[FeePaymentMethod.WITH_STABLECOIN]) {
    return {
      gasAmount: '0',
      feeTokenAmount: feeOptions[FeePaymentMethod.WITH_STABLECOIN],
    };
  }

  // Fall back to native currency fee
  if (feeOptions[FeePaymentMethod.WITH_NATIVE_CURRENCY]) {
    return {
      gasAmount: feeOptions[FeePaymentMethod.WITH_NATIVE_CURRENCY],
      feeTokenAmount: '0',
    };
  }

  // Default fallback
  return {
    gasAmount: '0',
    feeTokenAmount: '0',
  };
}
