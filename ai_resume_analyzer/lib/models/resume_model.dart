class ResumeModel {
  final int atsScore;
  final List strengths;
  final List weaknesses;
  final List missingSkills;
  final List improvedBullets;

  ResumeModel({
    required this.atsScore,
    required this.strengths,
    required this.weaknesses,
    required this.missingSkills,
    required this.improvedBullets,
  });

  factory ResumeModel.fromJson(Map<String, dynamic> json) {
    return ResumeModel(
      atsScore: json['ats_score'] ?? 0,
      strengths: json['strengths'] ?? [],
      weaknesses: json['weaknesses'] ?? [],
      missingSkills: json['missing_skills'] ?? [],
      improvedBullets: json['improved_bullets'] ?? [],
    );
  }
}