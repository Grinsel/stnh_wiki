# The Sword of Kahless

- **Type:** Event
- **ID:** `STH_klingon_story.11`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.11](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.11)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** The Sword of Kahless (text key `STH_klingon_story.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:swordOfKahless2Target`
- **Picture:** `sth_GFX_evt_theSwordOfKahless3` ([image](https://www.stnewhorizons.org/pictures/theSwordOfKahless3.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

Seven crew members of the \[Root.GetFleetName\] died attempting to locate the vault, crushed and incinerated as their environmental suits failed under the pressure and heat. \[Root.GetLeaderName\], leading the last leg of the expedition from the front, was unperturbed.

After months of exploring the cave networks across the southern highlands, at last a faint energy signature has been discovered. Beaming to the location \[Root.GetLeaderName\] is presented with a Hur'q forcefield barring the way to the airlock of the storage vault.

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
      - Max Distance: at most 200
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
        - Max Distance: at most 200
      - Is Valid Sword Of Kahless Target System: **yes**
    - **Random System Planet:**
      - **Where:**
        - **Not:** The owner exists
        - Planet class is **Class M-O (Temperate)**
      - Remember this as target *"swordOfKahless2Target"*
- **Otherwise:**
  - **The owner -> The capital planet -> The star system:**
    - **Closest System:**
      - +5 Min Steps
      - **Where:**
        - Is Valid Sword Of Kahless Target System: **yes**
        - **Any System Planet:**
          - **Not:** The owner exists
          - Planet class is **Class M-O (Temperate)**
      - **Random System Planet:**
        - **Where:**
          - **Not:** The owner exists
          - Planet class is **Class M-O (Temperate)**
        - Remember this as target *"swordOfKahless2Target"*
- **Target "swordOfKahless2Target":**
  - Set Carrier Flag: SwordOfKahless2Target

## Options (1)

1. Open the vault!

## Option 1 of 1: Open the vault!

Button text key: `STH_klingon_story.11.a`

### Effects

- **The owner:**
  - **Medium Scaling Research Reward:**
    - Research Type: Physics Research
  - **Enable special project:**
    - Name: Jungle Investigation
    - Location: Event Target:SwordOfKahless2Target
    - Owner: Root.Owner

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
