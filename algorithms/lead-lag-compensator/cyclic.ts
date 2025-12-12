/**
 * Lead-Lag Compensator - Cyclic Function
 * 
 * Implements a lead-lag compensator using discrete-time approximation.
 * 
 * Transfer function:
 * G(s) = K × [(1 + τ_lead×s) / (1 + α×τ_lead×s)] × [(1 + β×τ_lag×s) / (1 + τ_lag×s)]
 *            |___________ Lead _______________|   |__________ Lag _______________|
 * 
 * @param params - Compensator parameters
 * @param inputs - Input signals
 * @param state - Previous state or null
 * @param dt - Time step in seconds
 * @returns New state with outputs
 */
export function cyclic(
  params: Record<string, number>,
  inputs: { setpoint: number; feedback?: number; [key: string]: number | undefined },
  state: { output: number; [key: string]: unknown } | null,
  dt: number
): { 
  output: number; 
  leadOutput: number;
  error: number;
  leadState: number;
  lagState: number;
} {
  // Get parameters with defaults
  const k = params.k ?? 2;
  const tauLead = params.tauLead ?? 0.2;
  const tauLag = params.tauLag ?? 1;
  const alpha = params.alpha ?? 0.2;
  const beta = params.beta ?? 5;
  
  // Get inputs
  const setpoint = inputs.setpoint;
  const feedback = inputs.feedback ?? (state?.output as number ?? 0);
  
  // Initialize state on first call
  if (state === null) {
    return {
      output: 0,
      leadOutput: 0,
      error: 0,
      leadState: 0,
      lagState: 0
    };
  }
  
  // Get previous state values
  const prevLeadState = state.leadState as number;
  const prevLagState = state.lagState as number;
  
  // Calculate error
  const error = setpoint - feedback;
  
  // Lead network: (1 + τ_lead×s) / (1 + α×τ_lead×s)
  // Discrete approximation using Tustin's method
  const leadTauPole = alpha * tauLead;
  const leadA = (2 * tauLead - dt) / (2 * leadTauPole + dt);
  const leadB = (2 * tauLead + dt) / (2 * leadTauPole + dt);
  const leadC = (dt - 2 * leadTauPole) / (2 * leadTauPole + dt);
  
  // This is simplified - using first-order difference equation
  const leadCoeff = dt / (leadTauPole + dt);
  const leadOutput = (1 - leadCoeff) * prevLeadState + leadCoeff * error + 
                     (tauLead / (leadTauPole + dt)) * (error - (state.prevError as number ?? error));
  
  // Lag network: (1 + β×τ_lag×s) / (1 + τ_lag×s)
  const lagTauZero = beta * tauLag;
  const lagCoeff = dt / (tauLag + dt);
  const lagOutput = (1 - lagCoeff) * prevLagState + lagCoeff * leadOutput +
                    (lagTauZero / (tauLag + dt)) * (leadOutput - (state.prevLeadOutput as number ?? leadOutput));
  
  // Apply gain
  const output = k * lagOutput;
  
  return {
    output,
    leadOutput,
    error,
    leadState: leadOutput,
    lagState: lagOutput,
    prevError: error,
    prevLeadOutput: leadOutput
  } as { 
    output: number; 
    leadOutput: number;
    error: number;
    leadState: number;
    lagState: number;
  };
}
