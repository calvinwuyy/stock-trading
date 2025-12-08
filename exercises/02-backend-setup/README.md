# Exercise 02: Backend Setup (Spring Boot)

Goal: Scaffold a minimal Spring Boot REST app.

Tasks:
1. Initialize Maven project (or use Spring Initializr) targeting Java 17.
2. Add a single `GET /health` endpoint returning `ok`.
3. Add unit test for controller and a minimal `mvn verify` run.

Suggested commands:
```zsh
cd backend
# If using Spring Initializr via curl (example; adjust group/artifact):
# curl https://start.spring.io/starter.tgz -d dependencies=web -d bootVersion=3.3.5 -d javaVersion=17 -d groupId=com.portfolio -d artifactId=backend | tar -xz --strip-components=1
mvn -q -DskipTests package
java -jar target/*.jar
```

Check your understanding:
- What does `spring-boot-starter-web` include by default?
- How do you run only tests with Maven?
