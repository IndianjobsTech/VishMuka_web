# Contributing to VishMuka Business Platform

We love your input! We want to make contributing to VishMuka as easy and transparent as possible, whether it's:

- Reporting a bug
- Discussing the current state of the code
- Submitting a fix
- Proposing new features
- Becoming a maintainer

## Development Process

We use GitHub to host code, track issues and feature requests, as well as accept pull requests.

### Pull Request Process

1. Fork the repo and create your branch from `develop`.
2. If you've added code that should be tested, add tests.
3. If you've changed APIs, update the documentation.
4. Ensure the test suite passes.
5. Make sure your code lints.
6. Issue that pull request!

### Branch Naming Convention

- `feature/` - New features
- `bugfix/` - Bug fixes
- `hotfix/` - Critical fixes for production
- `refactor/` - Code refactoring
- `docs/` - Documentation updates

Examples:
- `feature/hr-employee-dashboard`
- `bugfix/payroll-calculation-error`
- `refactor/crm-service-optimization`

### Commit Message Format

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
<type>(<scope>): <description>

[optional body]

[optional footer(s)]
```

Types:
- `feat`: A new feature
- `fix`: A bug fix
- `docs`: Documentation only changes
- `style`: Changes that do not affect the meaning of the code
- `refactor`: A code change that neither fixes a bug nor adds a feature
- `test`: Adding missing tests or correcting existing tests
- `chore`: Changes to the build process or auxiliary tools

Examples:
```
feat(hr): add employee performance review module
fix(payroll): correct tax calculation for overtime hours
docs(api): update authentication endpoint documentation
```

## Code Style Guidelines

### TypeScript/JavaScript

- Use TypeScript for all new code
- Follow ESLint and Prettier configurations
- Use meaningful variable and function names
- Add JSDoc comments for public functions
- Prefer `const` over `let` when possible
- Use async/await over Promises when possible

### React/Next.js

- Use functional components with hooks
- Follow React Hooks rules
- Use proper TypeScript types for props
- Implement proper error boundaries
- Use Next.js App Router patterns

### Database

- Use Prisma schema for all database changes
- Write migrations for schema changes
- Add proper indexes for query performance
- Follow naming conventions (snake_case for tables/columns)

### API Design

- Follow RESTful principles
- Use proper HTTP status codes
- Include proper error handling
- Add input validation
- Document APIs with OpenAPI/Swagger

## Testing Guidelines

### Unit Tests

- Write tests for all business logic
- Aim for 90%+ test coverage
- Use meaningful test descriptions
- Mock external dependencies
- Test both success and error cases

### Integration Tests

- Test API endpoints end-to-end
- Test database interactions
- Test service integrations
- Use test databases

### E2E Tests

- Test critical user workflows
- Test across different browsers
- Test responsive design
- Test accessibility features

## Security Considerations

- Never commit sensitive data (passwords, API keys, etc.)
- Validate all user inputs
- Use parameterized queries to prevent SQL injection
- Implement proper authentication and authorization
- Follow OWASP security guidelines

## Performance Guidelines

- Optimize database queries
- Implement proper caching strategies
- Use pagination for large datasets
- Optimize images and assets
- Monitor and measure performance

## Code Review Process

All code changes happen through Pull Requests:

1. **Create PR**: Open a pull request with a clear title and description
2. **Automated Checks**: CI/CD pipeline runs tests and checks
3. **Peer Review**: At least one team member reviews the code
4. **Address Feedback**: Make requested changes
5. **Approval**: PR is approved and merged

### Code Review Checklist

Reviewers should check for:

- [ ] Code follows style guidelines
- [ ] Tests are included and passing
- [ ] Documentation is updated
- [ ] No breaking changes without migration path
- [ ] Security considerations are addressed
- [ ] Performance implications are considered
- [ ] Error handling is implemented

## Setting Up Development Environment

### Prerequisites

1. Node.js (v18+)
2. Docker and Docker Compose
3. PostgreSQL (v14+)
4. Redis (v6+)

### Setup Steps

1. Clone the repository
```bash
git clone https://github.com/IndianjobsTech/VishMuka_web.git
cd VishMuka_web
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. Start development services
```bash
docker-compose up -d postgres redis
```

5. Run database migrations
```bash
npm run migrate
npm run seed
```

6. Start development servers
```bash
npm run dev
```

## Issue Reporting

When reporting issues, please include:

1. **Bug Description**: Clear description of the problem
2. **Steps to Reproduce**: Detailed steps to reproduce the issue
3. **Expected Behavior**: What you expected to happen
4. **Actual Behavior**: What actually happened
5. **Environment**: OS, Node.js version, browser, etc.
6. **Screenshots**: If applicable
7. **Error Logs**: Complete error messages and stack traces

Use our issue templates when available.

## Feature Requests

When suggesting new features:

1. **Problem Statement**: What problem does this solve?
2. **Proposed Solution**: Detailed description of the feature
3. **Alternatives**: Other solutions you've considered
4. **Use Cases**: Who would use this and how?
5. **Implementation Ideas**: Technical approach (if you have ideas)

## Documentation Standards

- Use clear, concise language
- Include code examples
- Keep documentation up-to-date with code changes
- Use proper markdown formatting
- Include diagrams where helpful

## Community Guidelines

- Be respectful and inclusive
- Help others learn and grow
- Provide constructive feedback
- Follow the code of conduct
- Ask questions if you're unsure

## Recognition

Contributors will be recognized in our:

- README.md contributors section
- Release notes for significant contributions
- Community announcements

Thank you for contributing to VishMuka! 🚀