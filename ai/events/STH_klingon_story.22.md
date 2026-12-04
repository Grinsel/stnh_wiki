# The Sword of Kahless

- **Type:** Event
- **ID:** `STH_klingon_story.22`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.22](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.22)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** The Sword of Kahless (text key `STH_klingon_story.22.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theSwordOfKahless4` ([image](https://www.stnewhorizons.org/pictures/theSwordOfKahless4.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

While at first the medical journal seemed to be a dead end in the quest, it has in fact given us a new location to investigate.

Deep in the pages of the journal a Hur'q author makes reference to the location and travel times between five Hur'q bases in this part of the galaxy.

We know all of them except one, a seafloor research facility on an ocean world. By process of triangulation and correction for stellar drift we are able pinpoint its location.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Any System:**
    - **Any System Planet:**
      - **Not:** The owner exists
      - Planet class is **Class M-O (Temperate)**
    - **Distance:**
      - Source: Root.Owner.Capital Scope.Solar System
      - Min Distance: at least 50
      - Max Distance: at most 250
    - Is Valid Sword Of Kahless Target System: **yes**
- **Then do:**
  - **Pick a random system:**
    - **Where:**
      - **Any System Planet:**
        - **Not:** The owner exists
        - Planet class is **Class M-O (Temperate)**
      - **Distance:**
        - Source: Root.Owner.Capital Scope.Solar System
        - Min Distance: at least 50
        - Max Distance: at most 250
      - Is Valid Sword Of Kahless Target System: **yes**
    - **Random System Planet:**
      - **Where:**
        - **Not:** The owner exists
        - Planet class is **Class M-O (Temperate)**
      - Remember this as target *"swordOfKahless3Target"*
- **Otherwise:**
  - **The owner -> The capital planet -> The star system:**
    - **Closest System:**
      - +6 Min Steps
      - **Where:**
        - Is Valid Sword Of Kahless Target System: **yes**
        - **Any System Planet:**
          - **Not:** The owner exists
          - Planet class is **Class M-O (Temperate)**
      - **Random System Planet:**
        - **Where:**
          - **Not:** The owner exists
          - Planet class is **Class M-O (Temperate)**
        - Remember this as target *"swordOfKahless3Target"*
- **Target "swordOfKahless3Target":**
  - Set Carrier Flag: SwordOfKahless3Target

## Options (1)

1. Continue the expedition.

## Option 1 of 1: Continue the expedition.

Button text key: `STH_klingon_story.22.a`

### Effects

- **The owner:**
  - **Medium Scaling Research Reward:**
    - Research Type: Society Research
- **Enable special project:**
  - Name: Ocean Investigation
  - Location: Event Target:SwordOfKahless3Target
  - Owner: Root.Owner

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
