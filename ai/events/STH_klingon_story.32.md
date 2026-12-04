# The Sword of Kahless

- **Type:** Event
- **ID:** `STH_klingon_story.32`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.32](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.32)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** The Sword of Kahless (text key `STH_klingon_story.32.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theSwordOfKahless5` ([image](https://www.stnewhorizons.org/pictures/theSwordOfKahless5.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

We've located another semi-functional vault of Hur'q access codes, along with terraquads of biological research data. Applying these new access codes with our existing data highlights the location of an abandoned Hur'q civilian colony on a desert world.

The underwater research facility is destroyed shortly after the expedition ship reconfigured its Shields to their standard configuration, the enormous water pressure blasting the building into rubble.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Any System:**
    - **Any System Planet:**
      - **Not:** The owner exists
      - Is Hot: **yes**
    - **Distance:**
      - Source: Root.Owner.Capital Scope.Solar System
      - Min Distance: at least 75
      - Max Distance: at most 300
    - Is Valid Sword Of Kahless Target System: **yes**
- **Then do:**
  - **Pick a random system:**
    - **Where:**
      - **Any System Planet:**
        - **Not:** The owner exists
        - Is Hot: **yes**
      - **Distance:**
        - Source: Root.Owner.Capital Scope.Solar System
        - Min Distance: at least 75
        - Max Distance: at most 300
      - Is Valid Sword Of Kahless Target System: **yes**
    - **Random System Planet:**
      - **Where:**
        - **Not:** The owner exists
        - Is Hot: **yes**
      - Remember this as target *"swordOfKahless4Target"*
- **Otherwise:**
  - **The owner -> The capital planet -> The star system:**
    - **Closest System:**
      - +6 Min Steps
      - **Where:**
        - Is Valid Sword Of Kahless Target System: **yes**
        - **Any System Planet:**
          - **Not:** The owner exists
          - Is Hot: **yes**
      - **Random System Planet:**
        - **Where:**
          - **Not:** The owner exists
          - Is Hot: **yes**
        - Remember this as target *"swordOfKahless4Target"*
- **Target "swordOfKahless4Target":**
  - Set Carrier Flag: SwordOfKahless4Target

## Options (1)

1. Continue the expedition.

## Option 1 of 1: Continue the expedition.

Button text key: `STH_klingon_story.32.a`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 18`
    - `min = 350`
    - `max = 100000`
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 48`
    - `min = 1000`
    - `max = 1000000`
- **Enable special project:**
  - Name: Desert Investigation
  - Location: Event Target:SwordOfKahless4Target
  - Owner: Root.Owner

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
