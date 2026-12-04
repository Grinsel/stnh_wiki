# STH_onaction.7077

- **Type:** Event
- **ID:** `STH_onaction.7077`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.7077](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.7077)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_onaction` (faction: generic, category: misc, 65 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_onaction_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Sth Sync Tech Country Flag:**
  - Tech: Advanced Habitation Methods
  - FLAG: Sth Has Tech Society 16000
- **Sth Sync Tech Country Flag:**
  - Tech: Advanced Harvesting Methods
  - FLAG: Sth Has Tech Society 16001
- **Sth Sync Tech Country Flag:**
  - Tech: Advanced Industrialisation
  - FLAG: Sth Has Tech Society 16002
- **Sth Sync Tech Country Flag:**
  - Tech: Advanced Production Techniques
  - FLAG: Sth Has Tech Society 16003
- **Sth Sync Tech Country Flag:**
  - Tech: Advanced Research Production
  - FLAG: Sth Has Tech Society 16004
- **Sth Sync Tech Country Flag:**
  - Tech: Advanced Administration
  - FLAG: Sth Has Tech Society 16005
- **Sth Sync Tech Country Flag:**
  - Tech: Galactic Defensive War Theory
  - FLAG: Sth Has Tech Society Galactic 408
- **Sth Sync Tech Country Flag:**
  - Tech: Centralised Army Command
  - FLAG: Sth Has Tech Society Centralized 403
- **Sth Sync Tech Country Flag:**
  - Tech: National Pride
  - FLAG: Sth Has Tech Society 12315
- **Sth Sync Tech Country Flag:**
  - Tech: Fortified Ground Command
  - FLAG: Sth Has Tech Society 12292
- **Sth Sync Tech Country Flag:**
  - Tech: Global Defense Grid
  - FLAG: Sth Has Tech Society 12357
- **Sth Sync Tech Country Flag:**
  - Tech: Transwarp Communication
  - FLAG: Sth Has Tech Society New Worlds 1704
- **Sth Sync Tech Country Flag:**
  - Tech: Trellium-D Distillation
  - FLAG: Sth Has Tech Engineering Materials 1420
- **Sth Sync Tech Country Flag:**
  - Tech: Second-Generation Nanites
  - FLAG: Sth Has Tech Society 12727
- **Sth Sync Tech Country Flag:**
  - Tech: Third-Generation Nanites
  - FLAG: Sth Has Tech Society 12730
- **Sth Sync Tech Country Flag:**
  - Tech: Fourth-Generation Nanites
  - FLAG: Sth Has Tech Society 12732
- **Sth Sync Tech Country Flag:**
  - Tech: Section 31 Agency
  - FLAG: Sth Has Tech Society S31
- **Sth Sync Tech Country Flag:**
  - Tech: Medical Nano-bots
  - FLAG: Sth Has Tech Society 21803
- **Sth Sync Tech Country Flag:**
  - Tech: Improvoline
  - FLAG: Sth Has Tech Society 21807
- **Sth Sync Tech Country Flag:**
  - Tech: Weaponised Medical Scanner
  - FLAG: Sth Has Tech Physics Particles 884
- **Sth Sync Tech Country Flag:**
  - Tech: Neuro-Processing Adjunct
  - FLAG: Sth Has Tech Society 12661
- **Sth Sync Tech Country Flag:**
  - Tech: Trimatrix Adjunct Autonomy Protocols
  - FLAG: Sth Has Tech Society 12662
- **Sth Sync Tech Country Flag:**
  - Tech: Unimatrix Adjunct Autonomy Protocols
  - FLAG: Sth Has Tech Society 12663
- **Sth Sync Tech Country Flag:**
  - Tech: Primary Matrix Adjunct Autonomy Protocols
  - FLAG: Sth Has Tech Society 12664

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_game_start_country`
- `on_tech_increased`
- `on_yearly_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
