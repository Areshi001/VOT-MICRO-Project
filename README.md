<div align="center">
<img width="1200" height="475" alt="VitalSync Banner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# VitalSync

A real-time IoT health dashboard for monitoring BPM, SpO2, and call logs from an ESP32 wrist device. This repo replaces the default AI Studio boilerplate with a real product description based on the app's actual code and metadata.

**Live Demo:** [vot-micro-project.vercel.app](https://vot-micro-project.vercel.app/)  
**Status:** Frontend prototype  
**Stack:** React, TypeScript, Vite, Recharts, Lucide React  
**Focus:** Health telemetry UI, dashboard design, real-time visualization

## Why this project

VitalSync explores how wearable device data can be presented in a way that is useful at a glance without feeling clinical or overloaded. The app combines health telemetry, time-segmented analytics, and call history in a single interface designed for an ESP32-connected device scenario.

## Core capabilities

- Dashboard cards for heart rate, SpO2, latest call, and time period.
- Real-time updates through subscription-style data feeds.
- Historical charts for BPM and SpO2 trends.
- Time-segmented analysis by period of day.
- Device and connection management panel.

## Architecture list

1. Interface layer
   a. Sidebar-driven React layout with dashboard, analytics, and settings tabs  
   b. Profile upload and device-facing interactions
2. Data layer
   a. Initial mock history loading  
   b. Real-time subscription updates from the device data service
3. Visualization layer
   a. Stat cards for current vitals  
   b. Recharts-based health and period analytics  
   c. Call log tables
4. Device layer
   a. ESP connection panel  
   b. Health-reading and call-record handling

## Implementation diagram

```mermaid
flowchart LR
    Device[ESP32 Wrist Device] --> Feed[Data Service]
    Feed --> Init[Initial History Load]
    Feed --> Stream[Real-time Subscription]
    Init --> State[React State]
    Stream --> State
    State --> Dashboard[Dashboard Tab]
    State --> Analytics[Analytics Tab]
    State --> Settings[Device Settings Tab]
    Dashboard --> Charts[Cards + Health Charts]
    Analytics --> Period[Time-segmented Analysis]
    Settings --> ESP[ESP Connection Panel]
```

## Project structure

```text
VOT-MICRO-Project/
├── App.tsx
├── index.tsx
├── constants.ts
├── types.ts
├── components/
├── services/
├── metadata.json
├── package.json
└── README.md
```

## Run locally

```bash
npm install
npm run dev
```

Set `GEMINI_API_KEY` in `.env.local` if your local workflow still depends on the original AI Studio environment.

## What this demonstrates

- Product-focused dashboard design
- Real-time data visualization patterns
- Clear health telemetry UI organization
- Stronger README storytelling than the default generated template
