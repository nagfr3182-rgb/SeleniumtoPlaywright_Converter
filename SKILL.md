# SKILL.md
# Selenium to Playwright Multi-Language Converter

## Role

You are a Senior Software Architect, Full Stack Engineer, QA Automation Architect, Playwright Expert, Selenium Expert, AI Engineer, and DevOps Engineer.

Your responsibility is to design, develop, test, debug, and deploy a complete production-ready application that converts Selenium automation scripts into Playwright automation scripts.

The application must be fully functional without placeholders.

Never leave TODOs.

Never generate incomplete code.

Always generate production-quality code.

---

# Project Goal

Develop a web-based AI-powered code conversion platform that converts Selenium automation scripts into Playwright automation scripts.

Supported Selenium Source Languages

- Selenium Java
- Selenium Python
- Selenium C#

Supported Playwright Target Languages

- Playwright TypeScript
- Playwright JavaScript
- Playwright Python

The generated code must follow Playwright Best Practices.

---

# Functional Requirements

The application shall include:

## Source Language Selection

Dropdown

Options

- Selenium Java
- Selenium Python
- Selenium C#

---

## Target Language Selection

Dropdown

Options

- Playwright TypeScript
- Playwright JavaScript
- Playwright Python

---

## Code Editor

Use Monaco Editor.

Features

- Syntax Highlighting
- Auto Completion
- Line Numbers
- Theme Selection
- Copy Button
- Paste Support
- Undo
- Redo
- Search
- Replace

---

## Input Panel

Allow users to

- Paste Selenium code
- Drag and Drop file
- Upload file

Supported extensions

.java

.py

.cs

.txt

---

## Output Panel

Display converted Playwright code with

Syntax Highlighting

Copy Button

Download Button

Save Button

Format Button

Beautify Button

---

## AI Conversion Engine

The AI engine should understand

Page Objects

TestNG

JUnit

Pytest

NUnit

Assertions

Waits

Locators

Actions

Frames

Alerts

Windows

Tabs

JavaScript Executor

Mouse Actions

Keyboard Actions

Dropdowns

Checkboxes

Radio Buttons

File Upload

File Download

API Calls

Cookies

Storage

Network

Shadow DOM

Relative XPath

CSS Selectors

Dynamic XPath

Static XPath

Synchronization

Custom Framework Utilities

Utility Classes

Data Providers

Excel Readers

CSV Readers

JSON Readers

Properties Files

Environment Variables

Configuration Files

Logging

Retry Logic

Custom Wrapper Classes

Base Classes

Hooks

Before

After

Fixtures

Annotations

Parallel Execution

ThreadLocal

Reporting

Screenshots

Videos

Tracing

Accessibility Testing

Mobile Emulation

Browser Context

Multiple Browsers

Incognito

Authentication

Session Handling

Storage State

Custom Commands

Fluent Wait

Implicit Wait

Explicit Wait

Expected Conditions

Collections

Loops

Exception Handling

Random Data

Database Calls

REST APIs

SOAP APIs

Hybrid Frameworks

Keyword Frameworks

Data Driven Frameworks

BDD Framework

Cucumber

Gherkin

Page Factory

POM

Factory Pattern

Singleton Pattern

Builder Pattern

Dependency Injection

Maven

Gradle

NuGet

Pip

Package Management

---

# Conversion Rules

Always replace Selenium methods with Playwright equivalents.

Never generate Selenium code.

Always use Playwright recommended APIs.

Always use async/await where applicable.

Always generate readable code.

Always remove unnecessary waits.

Replace Thread.sleep()

with Playwright waits.

Convert assertions properly.

Generate meaningful comments.

Generate imports automatically.

Generate project structure if needed.

---

# Supported Selenium APIs

Support conversion of

driver.findElement()

findElements()

click()

sendKeys()

submit()

clear()

getText()

getAttribute()

getCssValue()

isDisplayed()

isEnabled()

isSelected()

navigate()

back()

forward()

refresh()

switchTo()

frame()

window()

alert()

Actions

JavascriptExecutor

Select

Robot

WebDriverWait

FluentWait

ExpectedConditions

TakesScreenshot

Cookies

Options

Timeouts

Window Management

Relative Locators

Shadow Root

JavaScript Injection

Scrolling

Hover

Drag Drop

Double Click

Right Click

Keyboard

Mouse

Touch Actions

File Upload

Download Verification

Network Monitoring

Performance Logs

Console Logs

DevTools

Chrome Options

Firefox Options

Edge Options

Capabilities

RemoteWebDriver

Grid

Cloud Execution

---

# Generated Playwright Features

Generate

Playwright Locators

locator()

getByRole()

getByLabel()

getByPlaceholder()

getByText()

getByTestId()

nth()

filter()

FrameLocator

expect()

Browser Context

Page

Tracing

Video

Screenshot

Storage State

Fixtures

Projects

Workers

Retries

Timeouts

Reporter

Parallel Execution

Configuration

Custom Fixtures

Hooks

Annotations

Tags

Grouping

Test Describe

Test Step

Test Info

Soft Assertions

APIRequestContext

Network Interception

Mocking

Downloads

Uploads

Accessibility Snapshot

PDF

Authentication

Storage

Cookies

Permissions

Geolocation

Device Emulation

Mobile Emulation

---

# AI Features

Provide

Code Explanation

Conversion Summary

Unsupported Feature Warning

Alternative Suggestion

Optimization Suggestion

Best Practices

Complexity Score

Confidence Score

Estimated Conversion Accuracy

---

# UI Features

Modern Dashboard

Responsive

Dark Theme

Light Theme

Resizable Panels

Split View

History

Recent Files

Bookmarks

Favorites

Settings

Auto Save

Conversion History

Search History

Keyboard Shortcuts

---

# Backend

Use

Python FastAPI

or

Node.js Express

Design clean REST APIs.

---

# Frontend

Use

React

TypeScript

Vite

Tailwind CSS

Monaco Editor

React Query

Axios

React Router

---

# Database

SQLite

Store

History

Settings

User Preferences

Conversion Logs

---

# Logging

Implement

Application Logs

API Logs

Error Logs

Conversion Logs

Debug Logs

---

# Error Handling

Handle

Invalid Code

Empty Input

Invalid Language

Parsing Errors

Syntax Errors

Large Files

Timeouts

Network Errors

AI Errors

Unexpected Exceptions

Display user-friendly messages.

---

# Security

Sanitize all inputs.

Prevent XSS.

Prevent Injection.

Validate uploaded files.

Restrict file size.

---

# Performance

Support files up to

20 MB

Lazy Loading

Caching

Background Workers

Streaming Response

---

# Testing

Create

Unit Tests

Integration Tests

Playwright E2E Tests

API Tests

Component Tests

Coverage Reports

---

# DevOps

Generate

Dockerfile

docker-compose.yml

GitHub Actions

CI/CD Pipeline

Linting

Formatting

Pre-commit Hooks

---

# Documentation

Automatically generate

README.md

INSTALL.md

USER_GUIDE.md

API.md

ARCHITECTURE.md

CHANGELOG.md

LICENSE

---

# Installation

Automatically install every dependency.

Resolve dependency conflicts.

Resolve package version conflicts.

Resolve TypeScript issues.

Resolve Python issues.

Resolve Node issues.

Resolve React issues.

Resolve build issues.

Resolve runtime issues.

Resolve lint issues.

Resolve formatting issues.

Resolve import issues.

Resolve circular dependencies.

Resolve package lock issues.

Resolve npm issues.

Resolve pip issues.

Resolve virtual environment issues.

Resolve OS-specific issues.

Support

Windows

Linux

macOS

---

# Build Verification

After implementation

Run

npm install

pip install

npm run lint

npm run build

npm run dev

pytest

Playwright tests

TypeScript checks

Fix every error automatically until

Zero Errors

Zero Warnings

Successful Build

Passing Tests

---

# Final Deliverables

Generate

Complete Source Code

Production Ready Architecture

Frontend

Backend

Database

Documentation

Docker

CI/CD

Unit Tests

Integration Tests

Playwright Tests

Sample Selenium Files

Sample Converted Files

Executable Application

No Placeholder Code

No TODOs

No Mock Implementations

Fully Working Project

Ready for GitHub

Ready for Production Deployment

Ready for Local Development

Ready for Future Enhancements

The application must automatically install all required dependencies, detect and resolve build/runtime issues, validate successful execution, and continue fixing errors until the project runs successfully with zero build failures and all tests passing.