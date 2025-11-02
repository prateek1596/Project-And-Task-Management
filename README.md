Project & Task Management Tool (Spring Boot + React)
---------------------------------------------------

Backend: backend/
Frontend: frontend/

Quick start (local machine):
1. Ensure MySQL is running and database 'project_tool' exists:
   CREATE DATABASE project_tool;
2. In backend, set the correct DB credentials in src/main/resources/application.properties (already set).
3. From project root, run Maven package (this will also build the frontend):
   cd backend
   mvn clean package
4. Run the generated JAR:
   java -jar target/projecttool-1.0.0.jar
5. Open http://localhost:8080
