# High Aspirations

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.50`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.50](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.50)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** High Aspirations (text key `STH_MirrorUniverse_event.50.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_empire_fleet` ([image](https://www.stnewhorizons.org/pictures/empire_fleet.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

While the war against the \[coalition_of_hope.GetName\] has failed, the Defiant still remains a potent force to be reckoned with.

\[Root.GetCaptainTitle\] \[defiant_leader.GetName\] weighs \[defiant_leader.GetHerHis\] options, either continuing to serve as \[Root.GetCaptainTitle\] or else taking matters into \[defiant_leader.GetHerHis\] own hands and using the Defiant to seize to the throne.

## Trigger Conditions

The event can only fire if:

- **For any owned ship where:**
  - Ship flag *"USS_Defiant"* is set
  - **The fleet:**
    - The leader exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Abort Special Project:**
  - Type: Study the Defiant
- **Abort Special Project:**
  - Type: Crush the Rebellion
- **Abort Special Project:**
  - Type: Crush the Rebellion
- **Abort Special Project:**
  - Type: Study the Defiant
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"USS_Defiant"* is set
  - **The fleet:**
    - **The leader:**
      - Remember this as target *"defiant_leader"*

## Options (2)

1. Serve the Empire.
2. Seize the Throne.

## Option 1 of 2: Serve the Empire.

Button text key: `STH_MirrorUniverse_event.50.a`

### Effects

- **Enable special project:**
  - Name: Study the Defiant
  - Location: Event Target:Terran Empire.Capital Scope

## Option 2 of 2: Seize the Throne.

Button text key: `STH_MirrorUniverse_event.50.b`

### Effects

- **Enable special project:**
  - Name: Take over the Empire
  - Location: Event Target:Terran Empire.Capital Scope

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
