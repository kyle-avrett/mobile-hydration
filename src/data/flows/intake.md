---
id: intake
name: Intake
order: 5
steps:
  - node: discord
  - node: tracker
    children:
      - label: Dispatch Intake Form
  - node: automation
    children:
      - label: Setup Tracker
      - label: Book Appointment
      - label: Post to Discord
      - label: Send Questionnaire
---

# Intake
