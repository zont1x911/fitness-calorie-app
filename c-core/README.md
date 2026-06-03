# FitCal C Core

This folder contains the C calculation layer prepared for the FitCal frontend prototype.

## What It Calculates

- BMI
- BMR using the Mifflin-St Jeor formula
- TDEE using a project-specific activity factor
- Recommended calorie deficit range
- Recommended target calorie range
- Protein and fat recommendation ranges

## Run Locally

```bash
make -C c-core test
```

## Current Mock Match

The test profile matches the frontend mock user:

- Age: 19
- Gender: male
- Height: 173 cm
- Weight: 71 kg
- Training: 3-5 times per week

Expected output is close to:

- BMI: 23.7
- BMR: about 1700 kcal
- TDEE: about 2400 kcal
- Fat loss intake: about 1800-2000 kcal
- Protein: about 115-145 g/day
- Fat: about 45-60 g/day

These values are intentionally aligned with the UI prototype so the frontend can later read real results from this C layer.
