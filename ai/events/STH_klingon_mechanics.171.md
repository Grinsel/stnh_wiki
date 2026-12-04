# House feud heats up again

- **Type:** Event
- **ID:** `STH_klingon_mechanics.171`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.171](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.171)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** none in the event data; the wiki's event list names it after the localisation key `STH_klingon_mechanics.171.name`
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- Has valid civic: **Great Houses**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - The leader exists
    - **The leader:**
      - Is the same as The root scope -> The leader
  - Remove modifier **"We have been stripped of our honour! This shameful act has caused major discontent amongst our warriors and left our House looking weak for the encircling petaQ!. Happiness: -50% Faction Influence: -50%"**
  - Get Faction Country Temp: **yes**
  - **Target "factionCountryTemp":**
    - **Set Subject Of:**
      - Who: Root
      - Preset: Great House
    - Set variable *"houseDisloyalty"* = -200
    - **The overlord:**
      - **Random Agreement:**
        - **Where:**
          - **The owner:**
            - Is the same as Target "klingon empire"
          - **Target:**
            - Is the same as Target "factionCountryTemp"
        - -25 Add Loyalty
    - **Every Relation:**
      - **Where:**
        - Is Great House Country: **yes**
        - **Any one of:**
          - **Has Relation Flag:**
            - Who: Prev
            - Flag: HouseAlliance
          - **Has Opinion Modifier:**
            - Who: Prev
            - Modifier: Allied Houses
      - **Set Subject Of:**
        - Who: Root
        - Preset: Great House
      - Set variable *"houseDisloyalty"* = 0
      - **Remove Opinion Modifier:**
        - Who: Event Target:Klingon Empire
        - Modifier: Suffered a medium dishonour
      - **Remove Opinion Modifier:**
        - Who: Event Target:Klingon Empire
        - Modifier: Suffered a large dishonour
      - **Remove Opinion Modifier:**
        - Who: Event Target:Klingon Empire
        - Modifier: Suffered a small dishonour
      - **Remove Opinion Modifier:**
        - Who: Event Target:Klingon Empire
        - Modifier: Received a medium boost to our honour
      - **Remove Opinion Modifier:**
        - Who: Event Target:Klingon Empire
        - Modifier: Received a large boost to our honour
      - **Remove Opinion Modifier:**
        - Who: Event Target:Klingon Empire
        - Modifier: Received a small boost to our honour
    - **Every Relation:**
      - **Where:**
        - Is Great House Country: **yes**
        - **Has Opinion Modifier:**
          - Who: Prev
          - Modifier: Feuding Houses
      - Apply opinion modifier *"opinion_ruled_by_a_rival"* towards Target "klingon empire"

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
