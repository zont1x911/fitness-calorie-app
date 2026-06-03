#include <assert.h>
#include <math.h>
#include <stdio.h>

#include "fitcal.h"

static int close_to(double actual, double expected, double tolerance) {
  return fabs(actual - expected) <= tolerance;
}

static void test_profile_matches_frontend_mock(void) {
  FitCalProfile profile = {
      19,
      FITCAL_GENDER_MALE,
      173.0,
      71.0,
      FITCAL_ACTIVITY_TRAINING_3_5};
  FitCalAnalysis analysis = fitcal_analyze_profile(profile);

  assert(close_to(analysis.bmi, 23.72, 0.02));
  assert(close_to(analysis.bmr, 1701.25, 0.01));
  assert(close_to(analysis.tdee, 2398.76, 0.02));
  assert(close_to(analysis.target_calories_min, 1798.76, 0.02));
  assert(close_to(analysis.target_calories_max, 1998.76, 0.02));
  assert(close_to(analysis.protein_min_g, 113.6, 0.01));
  assert(close_to(analysis.protein_max_g, 142.0, 0.01));
  assert(close_to(analysis.fat_min_g, 46.15, 0.01));
  assert(close_to(analysis.fat_max_g, 60.35, 0.01));
}

static void test_invalid_inputs_are_safe(void) {
  assert(fitcal_bmi(0.0, 71.0) == 0.0);
  assert(fitcal_bmi(173.0, 0.0) == 0.0);
  assert(fitcal_bmr_mifflin(173.0, 71.0, 0, FITCAL_GENDER_MALE) == 0.0);
  assert(fitcal_tdee(0.0, FITCAL_ACTIVITY_LIGHT) == 0.0);
}

int main(void) {
  test_profile_matches_frontend_mock();
  test_invalid_inputs_are_safe();
  puts("FitCal C core tests passed.");
  return 0;
}
