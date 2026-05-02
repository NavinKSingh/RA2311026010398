# Notification System Design

## Overview
This system schedules vehicle maintenance tasks and sends notifications.

## Flow
1. Fetch depots and vehicles
2. Apply knapsack algorithm to select best tasks
3. Trigger notification system

## Components
- Logging Middleware: logs all requests
- Scheduler: selects optimal tasks
- Notification Service: sends reminders

## Working
User → API → Scheduler → Notification → Log

## Tech Used
- Node.js
- Express
- Axios