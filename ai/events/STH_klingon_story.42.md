# The Sword of Kahless

- **Type:** Event
- **ID:** `STH_klingon_story.42`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.42](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.42)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** The Sword of Kahless (text key `STH_klingon_story.42.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theSwordOfKahless6` ([image](https://www.stnewhorizons.org/pictures/theSwordOfKahless6.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

The Hur'q evacuation documentation is extensive, listing the routes back to Hur'q space that each transport ship was to take, apparently by way of a wormhole. One item stands out: a cargo ship with a manifest labelled 'alien artefacts', its destination listed as a storage facility on an uninhabitable world far from here.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Any System:**
    - **Any System Planet:**
      - **Not:** The owner exists
      - Planet class is **Class Y (Demon)** OR Planet class is **Class N (Hot Reducing)**
    - **Distance:**
      - Source: Root.Owner.Capital Scope.Solar System
      - Min Distance: at least 100
      - Max Distance: at most 350
    - Is Valid Sword Of Kahless Target System: **yes**
- **Then do:**
  - **Pick a random system:**
    - **Where:**
      - **Any System Planet:**
        - **Not:** The owner exists
        - Planet class is **Class Y (Demon)** OR Planet class is **Class N (Hot Reducing)**
      - **Distance:**
        - Source: Root.Owner.Capital Scope.Solar System
        - Min Distance: at least 100
        - Max Distance: at most 350
      - Is Valid Sword Of Kahless Target System: **yes**
    - **Random System Planet:**
      - **Where:**
        - **Not:** The owner exists
        - Planet class is **Class Y (Demon)** OR Planet class is **Class N (Hot Reducing)**
      - Remember this as target *"swordOfKahless5Target"*
- **Otherwise:**
  - **The owner -> The capital planet -> The star system:**
    - **Closest System:**
      - +7 Min Steps
      - **Where:**
        - Is Valid Sword Of Kahless Target System: **yes**
        - **Any System Planet:**
          - **Not:** The owner exists
          - Planet class is **Class Y (Demon)** OR Planet class is **Class N (Hot Reducing)**
      - **Random System Planet:**
        - **Where:**
          - **Not:** The owner exists
          - Planet class is **Class Y (Demon)** OR Planet class is **Class N (Hot Reducing)**
        - Remember this as target *"swordOfKahless5Target"*
- **Target "swordOfKahless5Target":**
  - Set Carrier Flag: SwordOfKahless5Target

## Options (1)

1. Continue the expedition.

## Option 1 of 1: Continue the expedition.

Button text key: `STH_klingon_story.42.a`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 48`
    - `min = 1000`
    - `max = 1000000`
- **Enable special project:**
  - Name: The Vault
  - Location: Event Target:SwordOfKahless5Target
  - Owner: Root.Owner

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
