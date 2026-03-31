import 'dart:convert';
import 'dart:io';
import 'package:http/http.dart' as http;

class ApiService {
 static const String baseUrl = "http://10.143.132.251:5000";// emulator

  static Future<Map<String, dynamic>> uploadResume(File file) async {
    var request = http.MultipartRequest(
      "POST",
      Uri.parse("$baseUrl/api/resume/analyze"),
    );

    request.files.add(
      await http.MultipartFile.fromPath("resume", file.path),
    );

    var response = await request.send();
    var responseData = await response.stream.bytesToString();

    return jsonDecode(responseData);
  }
}