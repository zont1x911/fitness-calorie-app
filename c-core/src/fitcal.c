#include "fitcal.h"

static const double DEFICIT_MIN_KCAL = 400.0;
static const double DEFICIT_MAX_KCAL = 600.0;
static const double PROTEIN_MIN_PER_KG = 1.6;
static const double PROTEIN_MAX_PER_KG = 2.0;
static const double FAT_MIN_PER_KG = 0.65;
static const double FAT_MAX_PER_KG = 0.85;

double fitcal_bmi(double height_cm, double weight_kg) {
  double height_m;

  if (height_cm <= 0.0 || weight_kg <= 0.0) {
    return 0.0;
  }

  height_m = height_cm / 100.0;
  return weight_kg / (height_m * height_m);
}

double fitcal_bmr_mifflin(double height_cm, double weight_kg, int age, FitCalGender gender) {
  double gender_offset;

  if (height_cm <= 0.0 || weight_kg <= 0.0 || age <= 0) {
    return 0.0;
  }

  gender_offset = gender == FITCAL_GENDER_FEMALE ? -161.0 : 5.0;
  return (10.0 * weight_kg) + (6.25 * height_cm) - (5.0 * age) + gender_offset;
}

double fitcal_activity_factor(FitCalActivityLevel level) {
  switch (level) {
    case FITCAL_ACTIVITY_SEDENTARY:
      return 1.20;
    case FITCAL_ACTIVITY_LIGHT:
      return 1.32;
    case FITCAL_ACTIVITY_TRAINING_3_5:
      return 1.41;
    case FITCAL_ACTIVITY_ACTIVE:
      return 1.60;
    default:
      return 1.20;
  }
}

double fitcal_tdee(double bmr, FitCalActivityLevel level) {
  if (bmr <= 0.0) {
    return 0.0;
  }

  return bmr * fitcal_activity_factor(level);
}

FitCalAnalysis fitcal_analyze_profile(FitCalProfile profile) {
  FitCalAnalysis analysis;

  analysis.bmi = fitcal_bmi(profile.height_cm, profile.weight_kg);
  analysis.bmr = fitcal_bmr_mifflin(
      profile.height_cm,
      profile.weight_kg,
      profile.age,
      profile.gender);
  analysis.tdee = fitcal_tdee(analysis.bmr, profile.activity_level);
  analysis.deficit_min = DEFICIT_MIN_KCAL;
  analysis.deficit_max = DEFICIT_MAX_KCAL;
  analysis.target_calories_min = analysis.tdee - analysis.deficit_max;
  analysis.target_calories_max = analysis.tdee - analysis.deficit_min;
  analysis.protein_min_g = profile.weight_kg * PROTEIN_MIN_PER_KG;
  analysis.protein_max_g = profile.weight_kg * PROTEIN_MAX_PER_KG;
  analysis.fat_min_g = profile.weight_kg * FAT_MIN_PER_KG;
  analysis.fat_max_g = profile.weight_kg * FAT_MAX_PER_KG;

  if (analysis.target_calories_min < 0.0) {
    analysis.target_calories_min = 0.0;
  }

  if (analysis.target_calories_max < 0.0) {
    analysis.target_calories_max = 0.0;
  }

  return analysis;
}
