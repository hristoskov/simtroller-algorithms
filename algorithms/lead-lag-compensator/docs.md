# Lead-Lag Compensator

## Overview

The Lead-Lag Compensator is a classical control technique that combines phase lead and phase lag networks to improve both transient response and steady-state accuracy. It's widely used in industrial control systems for fine-tuning system dynamics.

## Theory

### Transfer Function

The compensator transfer function is:

```
G(s) = K × G_lead(s) × G_lag(s)
```

Where:

**Lead Network:**
```
G_lead(s) = (1 + τ_lead × s) / (1 + α × τ_lead × s),  α < 1
```

**Lag Network:**
```
G_lag(s) = (1 + β × τ_lag × s) / (1 + τ_lag × s),  β > 1
```

### Phase Characteristics

| Network | Phase Effect | Purpose |
|---------|-------------|---------|
| Lead (α < 1) | Adds phase lead | Improves transient response, increases stability margins |
| Lag (β > 1) | Adds phase lag | Reduces steady-state error, increases low-frequency gain |

### Frequency Response

```
            Lead Network               Lag Network
    Gain                        Gain
     │    ╱───────               │ ───────╲
     │   ╱                       │          ╲
     │  ╱                        │           ───────
     │ ╱                         │
     └──────────────► ω          └──────────────► ω
       1/τ   1/ατ                  1/βτ    1/τ
```

## Parameters

| Parameter | Symbol | Range | Default | Description |
|-----------|--------|-------|---------|-------------|
| Gain | K | 0.1 - 20 | 2 | Overall compensator gain |
| Lead Time Constant | τ_lead | 0.01 - 2s | 0.2s | Lead network time constant |
| Lag Time Constant | τ_lag | 0.01 - 5s | 1s | Lag network time constant |
| Lead Ratio | α | 0.05 - 1 | 0.2 | Determines phase lead amount |
| Lag Ratio | β | 1 - 20 | 5 | Determines phase lag amount |

### Parameter Effects

**Lead Ratio (α):**
- Smaller α → More phase lead
- Typical range: 0.1 to 0.5
- Maximum phase lead: φ_max = arcsin((1-α)/(1+α))

**Lag Ratio (β):**
- Larger β → More low-frequency gain
- Typical range: 3 to 10
- Increases DC gain by factor of β

## Design Guidelines

### Lead Compensator Design

1. Determine required phase margin improvement
2. Calculate α from: α = (1 - sin(φ_max)) / (1 + sin(φ_max))
3. Place maximum phase at crossover frequency: ω_m = 1 / (τ_lead × √α)
4. Adjust gain K to achieve desired crossover

### Lag Compensator Design

1. Determine steady-state error requirement
2. Set β to provide necessary DC gain increase
3. Place lag corner frequency well below crossover: ω_lag ≈ ω_c / 10

### Combined Lead-Lag

1. Design lead section first for stability/transient response
2. Add lag section for steady-state accuracy
3. Verify stability margins are maintained

## Implementation Notes

### Discrete-Time Approximation

Using Tustin's bilinear transform:

```
s ≈ (2/T) × (z - 1) / (z + 1)
```

This preserves frequency response characteristics better than forward/backward Euler methods.

### Anti-Windup

For systems with output saturation, consider:
- Limiting internal integrator states
- Using conditional integration
- Back-calculation methods

## Applications

- **Motor speed control**: Improving response time while maintaining accuracy
- **Temperature control**: Reducing overshoot in thermal systems
- **Position control**: Achieving fast settling with zero steady-state error
- **Power systems**: Stabilizing grid frequency response

## Comparison with PID

| Aspect | Lead-Lag | PID |
|--------|----------|-----|
| Complexity | Moderate | Low |
| Tuning | Frequency-domain | Time-domain |
| Noise sensitivity | Lower | Higher (derivative) |
| Steady-state error | Excellent | Excellent |
| High-frequency rolloff | Natural | Requires filtering |

## References

1. Franklin, G.F., Powell, J.D., and Emami-Naeini, A., "Feedback Control of Dynamic Systems", Pearson, 7th Edition
2. Dorf, R.C. and Bishop, R.H., "Modern Control Systems", Pearson, 13th Edition
3. Nise, N.S., "Control Systems Engineering", Wiley, 7th Edition
