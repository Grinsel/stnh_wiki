# ancrel.9999

- **Type:** Event
- **ID:** `ancrel.9999`
- **Listed in:** [Events > ancrel](https://www.stnewhorizons.org/ai/events/groups/ancrel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.9999](https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.9999)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `ancrel` (faction: generic, category: misc, 40 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `ancient_relics_site_spawn_event.txt`

## Trigger Conditions

The event can only fire if:

- **FROM:**
  - **None of these:**
    - archaeological_site exists
    - Has Carrier Flag: Suppress Archaeological Sites
    - **The star system:**
      - Star flag *"suppress_archaeological_sites"* is set
    - Has deposit **+1**
    - Has deposit **+2**
    - Has deposit **+3**
    - Has deposit **+4**
    - Has deposit **+5**
    - Has deposit **+6**
    - Has deposit **+7**
    - Has deposit **+8**
    - Has deposit **+9**
    - Has deposit **+10**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **400:**
  - **5:**
    - **Modifier:**
      - Factor: Value:Scripted Modifier Mult
      - `MODIFIER = true`
      - `find_arc_site_on_survey_chance_mult = true`
    - **Modifier:**
      - `factor = 0.2`
      - **Any one of:**
        - **The owner:**
          - Is AI-controlled
        - **The owner:**
          - Country flag *"discovered_site"* is set
    - **The source:**
      - Prevent Anomaly: **yes**
    - **If the following is true:**
      - The source -> Archaeological Site exists
    - **Then do:**
      - **The owner:**
        - Set country flag *"discovered_site"* (1800 days)

## Flags set by this event

`discovered_site`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
