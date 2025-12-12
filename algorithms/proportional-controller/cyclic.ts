/**
 * Proportional Controller - Cyclic Function
 * 
 * Implements a simple P controller: u(t) = Kp * e(t)
 * 
 * @param params - Controller parameters { kp: number }
 * @param inputs - Input signals { setpoint: number, feedback?: number }
 * @param state - Previous state or null for first call
 * @param dt - Time step in seconds
 * @returns New state with output value
 */
export function cyclic(
  params: Record<string, number>,
  inputs: { setpoint: number; feedback?: number; [key: string]: number | undefined },
  state: { output: number; [key: string]: unknown } | null,
  dt: number
): { output: number; error: number } {
  // Get proportional gain
  const kp = params.kp ?? 2;
  
  // Get setpoint and feedback
  const setpoint = inputs.setpoint;
  const feedback = inputs.feedback ?? (state?.output ?? 0);
  
  // Calculate error
  const error = setpoint - feedback;
  
  // Proportional control law: u = Kp * e
  const output = kp * error;
  
  return {
    output,
    error
  };
}
