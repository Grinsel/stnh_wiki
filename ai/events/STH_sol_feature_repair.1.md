# STH_sol_feature_repair.1

- **Type:** Event
- **ID:** `STH_sol_feature_repair.1`
- **Listed in:** [Events > STH_sol_feature_repair](https://www.stnewhorizons.org/ai/events/groups/sth-sol-feature-repair.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_sol_feature_repair&selectedEvent=STH_sol_feature_repair.1](https://www.stnewhorizons.org/events.html?namespace=STH_sol_feature_repair&selectedEvent=STH_sol_feature_repair.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_sol_feature_repair` (faction: generic, category: misc, 1 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_sol_feature_repair_events.txt`

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **Not:** Global flag *"sth_sol_mars_landmarks_restored_451_ares"* is set
  - **Not:** Global flag *"sth_sol_mars_verteron_array_restored_451"* is set
  - **Not:** Global flag *"sth_sol_luna_landmarks_deduplicated_451"* is set
  - **Not:** Global flag *"sth_betazed_landmarks_deduplicated_451"* is set
  - **Not:** Global flag *"sth_ferenginar_landmarks_deduplicated_451"* is set
  - **Not:** Global flag *"sth_sona_prime_landmarks_deduplicated_451"* is set
  - **Not:** Global flag *"sth_zakdorn_landmarks_deduplicated_451"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Global flag *"sth_sol_mars_landmarks_restored_451_ares"* is set
- **Then do:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Sol Mars
      - Planet class is **Class D (Geomorteus)** OR Planet class is **Class K (Adaptable)**
    - Sth Normalize Sol Mars Landmarks: **yes**
  - Set global flag *"sth_sol_mars_landmarks_restored_451_ares"*
- **If the following is true:**
  - **Not:** Global flag *"sth_sol_mars_verteron_array_restored_451"* is set
- **Then do:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Sol Mars
    - Sth Add Sol Mars Verteron Array: **yes**
  - Set global flag *"sth_sol_mars_verteron_array_restored_451"*
- **If the following is true:**
  - **Not:** Global flag *"sth_sol_luna_landmarks_deduplicated_451"* is set
- **Then do:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Sol Earth Luna
    - **If the following is true:**
      - Has deposit **Orpheus Mining Colony**
    - **Then do:**
      - Sth Normalize Sol Luna Confederacy Landmarks: **yes**
    - **Otherwise:**
      - Sth Normalize Sol Luna Landmarks: **yes**
  - Set global flag *"sth_sol_luna_landmarks_deduplicated_451"*
- **If the following is true:**
  - **Not:** Global flag *"sth_betazed_landmarks_deduplicated_451"* is set
- **Then do:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Planet Betazed
    - Sth Normalize Betazed Landmarks: **yes**
  - Set global flag *"sth_betazed_landmarks_deduplicated_451"*
- **If the following is true:**
  - **Not:** Global flag *"sth_ferenginar_landmarks_deduplicated_451"* is set
- **Then do:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Planet Ferenginar
    - Sth Normalize Ferenginar Landmarks: **yes**
  - Set global flag *"sth_ferenginar_landmarks_deduplicated_451"*
- **If the following is true:**
  - **Not:** Global flag *"sth_sona_prime_landmarks_deduplicated_451"* is set
- **Then do:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Planet Sona Prime
    - Sth Normalize Sona Prime Landmarks: **yes**
  - Set global flag *"sth_sona_prime_landmarks_deduplicated_451"*
- **If the following is true:**
  - **Not:** Global flag *"sth_zakdorn_landmarks_deduplicated_451"* is set
- **Then do:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Planet Zakdorn
    - Sth Normalize Zakdorn Landmarks: **yes**
  - Set global flag *"sth_zakdorn_landmarks_deduplicated_451"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_monthly_pulse_country`

## Flags set by this event

`sth_betazed_landmarks_deduplicated_451`, `sth_ferenginar_landmarks_deduplicated_451`, `sth_sol_luna_landmarks_deduplicated_451`, `sth_sol_mars_landmarks_restored_451_ares`, `sth_sol_mars_verteron_array_restored_451`, `sth_sona_prime_landmarks_deduplicated_451`, `sth_zakdorn_landmarks_deduplicated_451`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
