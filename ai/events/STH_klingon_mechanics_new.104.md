# Dispense Discommendation

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.104`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.104](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.104)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** Dispense Discommendation (text key `STH_klingon_mechanics.104.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_mechanics2.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

This is surely joke? The \[Root.GetName\] has done nothing to warrant such... dishonour!

## Description variant 2 of 3

You reveal your true intentions then? Ever the politician, \[Root.Owner.Leader.GetName\].

## Description variant 3 of 3

Very droll, Epetai. I almost thought you were serious for a moment there.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Get House Leader Or Gin Tak: **yes**
- **Random Subject:**
  - **Where:**
    - Country flag *"great_house_temp_discom"* is set
  - Remember this as target *"factionCountryTemp"*

## Options (2)

1. Discommend \[factionCountryTemp.GetName\].
2. Back.

## Option 1 of 2: Discommend \[factionCountryTemp.GetName\].

Button text key: `STH_klingon_mechanics_new.104.a`

### Requires

The option can only be picked if:

- **Hidden Trigger:**
  - The owner exists
  - The leader exists
- **Hidden Trigger:**
  - **The owner:**
    - Has Unity: Amount: at least 500
- **Hidden Trigger:**
  - **Target "factionCountryTemp.leader":**
    - **Not:** Is the same as The root scope -> The leader
- **Hidden Trigger:**
  - **Target "factionCountryTemp":**
    - **None of these:**
      - Country flag *"striped_house_honour"* is set
      - Has active modifier **We have been stripped of our honour! This shameful act has caused major discontent amongst our warriors and left our House looking weak for the encircling petaQ!. Happiness: -50% Faction Influence: -50%**

### Effects

- Custom Gui: STH Yellow Option
- **The owner:**
  - Large Fixed Unity Cost: **yes**
- **Random Agreement:**
  - **Where:**
    - **The owner:**
      - Is the same as Target "klingon empire"
    - **Target:**
      - Is the same as Target "factionCountryTemp"
  - -75 Add Loyalty
- **Target "factionCountryTemp":**
  - ***Behind the scenes:***
    - Apply modifier **"We have been stripped of our honour! This shameful act has caused major discontent amongst our warriors and left our House looking weak for the encircling petaQ!. Happiness: -50% Faction Influence: -50%"**
    - **If the following is true:**
      - Has active modifier **The Order of Basai is the name given to the master poets and storytellers amongst the Klingon people. Their passion and gift for telling tales of glory affords them great respect from fellow Klingons.**
    - **Then do:**
      - **Target "klingon empire":**
        - Add Relic: Order of the Basai
    - Remove modifier **"The Order of Basai is the name given to the master poets and storytellers amongst the Klingon people. Their passion and gift for telling tales of glory affords them great respect from fellow Klingons."**
    - Set country flag *"striped_house_honour"* (7200 days)
    - Remove country flag *"great_house_temp_discom"*
    - Apply modifier **"We have been stripped of our honour! This shameful act has caused major discontent amongst our warriors and left our House looking weak for the encircling petaQ!. Happiness: -50% Faction Influence: -50%"**
    - **If the following is true:**
      - Has active modifier **The Yan-Isleth, or Brotherhood of the Sword, are an elite Klingon division who will protect the Klingon chancellor with their lives.**
    - **Then do:**
      - **The owner:**
        - **If the following is true:**
          - **Not:** Has Relic: Yan-Isleth
        - **Then do:**
          - Add Relic: Yan-Isleth
    - **If the following is true:**
      - Has active modifier **We claim the Torch of G'Boj! The Torch illuminates the darkness whence all other lights go out.**
    - **Then do:**
      - **Target "klingon empire":**
        - **If the following is true:**
          - **Not:** Has Relic: Torch of G'boj
        - **Then do:**
          - Add Relic: Torch of G'boj
    - **If the following is true:**
      - Has active modifier **We claim the Hand of Kull! This weapon was once wielded by Kull, one of Kahless's greatest warriors.**
    - **Then do:**
      - **Target "klingon empire":**
        - **If the following is true:**
          - **Not:** Has Relic: Hand of Kull
        - **Then do:**
          - Add Relic: Hand of Kull
    - **If the following is true:**
      - Has active modifier **We claim the Sabak's Armour! This armour was worn by Sabak, one of Kahless's staunchest defenders.**
    - **Then do:**
      - **Target "klingon empire":**
        - **If the following is true:**
          - **Not:** Has Relic: Sabak's Armour
        - **Then do:**
          - Add Relic: Sabak's Armour
    - **If the following is true:**
      - Has active modifier **The Order of the Bat'leth is an exclusive Klingon group, a status awarded to warriors who had distinguished themselves in battle. Their battlehardened veterans serve the Empire loyally.**
    - **Then do:**
      - **Target "klingon empire":**
        - **If the following is true:**
          - **Not:** Has Relic: Order of the Bat'leth
        - **Then do:**
          - Add Relic: Order of the Bat'leth
    - Remove modifier **"We claim the Torch of G'Boj! The Torch illuminates the darkness whence all other lights go out."**
    - Remove modifier **"We claim the Hand of Kull! This weapon was once wielded by Kull, one of Kahless's greatest warriors."**
    - Remove modifier **"We claim the Sabak's Armour! This armour was worn by Sabak, one of Kahless's staunchest defenders."**
    - Remove modifier **"The Yan-Isleth, or Brotherhood of the Sword, are an elite Klingon division who will protect the Klingon chancellor with their lives."**
    - Remove modifier **"The Order of the Bat'leth is an exclusive Klingon group, a status awarded to warriors who had distinguished themselves in battle. Their battlehardened veterans serve the Empire loyally."**
    - Apply opinion modifier *"opinion_house_discommendation"* towards Target "klingon empire"
    - **Remove Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Our honour has been restored
    - **Set Subject Of:**
      - Who: Root
      - Preset: Great House Disloyal
    - **The overlord:**
      - **Every Agreement:**
        - **Where:**
          - Agreement Preset: Great House Disloyal
        - **Set Agreement Preset:**
          - Preset: Great House Disloyal
          - Apply Terms: **yes**
    - Set variable *"houseDisloyalty"* = 200
    - **Every Relation:**
      - **Where:**
        - **Has Opinion Modifier:**
          - Who: Prev
          - Modifier: Allied Houses
      - Set variable *"houseDisloyalty"* = 100
      - **Remove Opinion Modifier:**
        - Who: Event Target:Klingon Empire
        - Modifier: Discommended Our Ally
    - Set country flag *"striped_house_honour"* (7200 days)

### Flags set

`striped_house_honour`

## Option 2 of 2: Back.

Button text key: `STH_klingon_mechanics.104.z`

### Effects

- Custom Gui: STH Yellow Option
- Trigger event [STH_klingon_mechanics_new.100](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md)
- **Pick a random country:**
  - **Where:**
    - Country flag *"great_house_temp_discom"* is set
  - Remove country flag *"great_house_temp_discom"*

### Triggers events

- [The \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md) (`STH_klingon_mechanics_new.100`)

## Triggered By (1)

Events that fire this event:

- [The \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md) (`STH_klingon_mechanics_new.100`) - via option 5 "Dispense discommendation."

## Triggers (1)

Events this event fires:

- [The \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md) (`STH_klingon_mechanics_new.100`) - from option 2

## Event Chain

Part of a chain of 46 events linked by triggering. Chain start: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`)
- depth 1: [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md)
- depth 2: [Planet Administration](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.101.md) (`STH_klingon_mechanics_new.101`)
- depth 3: [The \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md) (`STH_klingon_mechanics_new.100`)
- depth 4: [Dispense Discommendation](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.104.md) (`STH_klingon_mechanics_new.104`) <- **this event**

## Flags set by this event

`striped_house_honour`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
