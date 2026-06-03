#ifndef FITCAL_H
#define FITCAL_H

#ifdef __cplusplus
extern "C" {
#endif

typedef enum {
  FITCAL_GENDER_MALE = 0,
  FITCAL_GENDER_FEMALE = 1
} FitCalGender;

typedef enum {
  FITCAL_ACTIVITY_SEDENTARY = 0,
  FITCAL_ACTIVITY_LIGHT = 1,
  FITCAL_ACTIVITY_TRAINING_3_5 = 2,
  FITCAL_ACTIVITY_ACTIVE = 3
} FitCalActivityLevel;

typedef struct {
  int age;
  FitCalGender gender;
  double height_cm;
  double weight_kg;
  FitCalActivityLevel activity_level;
} FitCalProfile;

typedef struct {
  double bmi;
  double bmr;
  double tdee;
  double target_calories_min;
  double target_calories_max;
  double deficit_min;
  double deficit_max;
  double protein_min_g;
  double protein_max_g;
  double fat_min_g;
  double fat_max_g;
} FitCalAnalysis;

double fitcal_bmi(double height_cm, double weight_kg);
double fitcal_bmr_mifflin(double height_cm, double weight_kg, int age, FitCalGender gender);
double fitcal_activity_factor(FitCalActivityLevel level);
double fitcal_tdee(double bmr, FitCalActivityLevel level);
FitCalAnalysis fitcal_analyze_profile(FitCalProfile profile);

#ifdef __cplusplus
}
#endif

#endif
