# Restore House Honour

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.105`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.105](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.105)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** Restore House Honour (text key `STH_klingon_mechanics.105.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_mechanics2.txt`

## Description

You've seen sense then? The \[Root.GetName\]'s honour and integrity should never have been questioned, but if you truly wish to restore our place, then let us move forward for the good of the \[Root.Owner.GetName\].

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Get House Leader Or Gin Tak: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"factionCountryTemp"* is set
  - Remember this as target *"factionCountryTemp"*

## Options (3)

1. Restore the \[Root.GetName\]'s honour.
2. Back.
3. Close channel.

## Option 1 of 3: Restore the \[Root.GetName\]'s honour.

Button text key: `STH_klingon_mechanics.105.a`

### Requires

The option can only be picked if:

- **Hidden Trigger:**
  - **The owner:**
    - Has Unity: Amount: at least 500
- **Hidden Trigger:**
  - **Target "factionCountryTemp":**
    - Country flag *"striped_house_honour"* is set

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
  - +75 Add Loyalty
- ***Behind the scenes:***
  - Remove modifier **"We have been stripped of our honour! This shameful act has caused major discontent amongst our warriors and left our House looking weak for the encircling petaQ!. Happiness: -50% Faction Influence: -50%"**
  - **Target "factionCountryTemp":**
    - Remove country flag *"striped_house_honour"*
    - Remove modifier **"We have been stripped of our honour! This shameful act has caused major discontent amongst our warriors and left our House looking weak for the encircling petaQ!. Happiness: -50% Faction Influence: -50%"**
    - Set country flag *"honour_restored_to_us"* (360 days)
    - Set variable *"houseDisloyalty"* = -150
    - **Remove Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: House Discommendation
    - **Remove Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Our honour has been restored
    - **Every Relation:**
      - **Where:**
        - **Has Relation Flag:**
          - Who: Prev
          - Flag: HouseAlliance
      - Set variable *"houseDisloyalty"* = -50
- **For every country:**
  - **Where:**
    - Country flag *"factionCountryTemp"* is set
  - Remove country flag *"factionCountryTemp"*

### Flags set

`honour_restored_to_us`

## Option 2 of 3: Back.

Button text key: `STH_klingon_mechanics.103.z`

### Effects

- Custom Gui: STH Yellow Option
- Trigger event [STH_klingon_mechanics_new.100](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md)

### Triggers events

- [The \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md) (`STH_klingon_mechanics_new.100`)

## Option 3 of 3: Close channel.

Button text key: `STH_klingon_mechanics.100.z`

### Effects

- Custom Gui: STH Yellow Option
- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Country flag *"factionCountryTemp"* is set
    - Remove country flag *"factionCountryTemp"*

## Triggered By (1)

Events that fire this event:

- [The \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md) (`STH_klingon_mechanics_new.100`) - via option 6 "Restore honour."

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
- depth 4: [Restore House Honour](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.105.md) (`STH_klingon_mechanics_new.105`) <- **this event**

## Flags set by this event

`honour_restored_to_us`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
