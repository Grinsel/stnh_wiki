# Klingon High Council

- **Type:** Event
- **ID:** `STH_klingon_mechanics.1021`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1021](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1021)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** Klingon High Council (text key `STH_klingon_mechanics.1021.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_mechanics.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

I am \[houseLeader.GetName\] of the \[From.GetName\]. Which of my warriors do you wish to honour with a commission in the Imperial Fleet?

## Description variant 2 of 2

Qapla', \[Root.GetRulerTitle\]. I am \[houseLeader.GetName\], gin'tak of your house. Which of your warriors do you wish to honour with a commission in the Imperial Fleet?

**Condition** (this text is used if):

- Target "houseLeader" exists
- **Target "houseLeader":**
  - Is the same as The root scope -> The leader

## Trigger Conditions

The event can only fire if:

- Has valid civic: **Great Houses**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **The root scope:**
    - **Every Pop Faction:**
      - **Where:**
        - **The root scope -> The source:**
          - Country flag *"houseCountry:@prev"* is set
      - Remember this as target *"houseFaction"*
      - **The leader:**
        - **If the following is true:**
          - **Not:** Is the same as The root scope -> The leader
        - **Then do:**
          - Remember this as target *"houseLeader"*
        - **Otherwise:**
          - **If the following is true:**
            - The root scope -> The source exists
            - **The root scope -> The source:**
              - **For any owned leader where:**
                - Leader flag *"houseSecondLeader"* is set
          - **Then do:**
            - **The root scope -> The source:**
              - **Pick a random owned leader:**
                - **Where:**
                  - Leader flag *"houseSecondLeader"* is set
                - Remember this as target *"houseLeader"*
          - **Otherwise, if:**
            - The root scope -> The source exists
          - **Then do:**
            - **The root scope -> The source:**
              - **Create a new leader:**
                - Name:
                - Class: Official
                - Gender: Male
                - **Effect:**
                  - Remember this as target *"houseLeader"*
                  - Set leader flag *"houseSecondLeader"*
  - **Pick a random owned leader:**
    - **Where:**
      - Is Stnh Commander: **yes**
    - Remember this as target *"houseLeader1"*
  - **Pick a random owned leader:**
    - **Where:**
      - Is Stnh Commander: **yes**
      - **None of these:**
        - Target "houseLeader1" exists AND Is the same as Target "houseLeader1"
    - Remember this as target *"houseLeader2"*
  - **Pick a random owned leader:**
    - **Where:**
      - Is Stnh Commander: **yes**
      - **None of these:**
        - Target "houseLeader1" exists AND Is the same as Target "houseLeader1"
        - Target "houseLeader2" exists AND Is the same as Target "houseLeader2"
    - Remember this as target *"houseLeader3"*

## Options (5)

1. Refresh list.
2. Recruit \[houseLeader1.GetName\].
3. Recruit \[houseLeader2.GetName\].
4. Recruit \[houseLeader3.GetName\].
5. Back.

## Option 1 of 5: Refresh list.

Button text key: `STH_klingon_mechanics.1021.a`

### Shows if

The option is only shown if:

- Target "houseLeader3" exists

### Effects

- Custom Gui: STH Yellow Option
- ***Behind the scenes:***
  - Trigger event [STH_klingon_mechanics.1021](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1021.md)

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1021.md) (`STH_klingon_mechanics.1021`)

## Option 2 of 5: Recruit \[houseLeader1.GetName\].

Button text key: `STH_klingon_mechanics.1021.b`

### Requires

The option can only be picked if:

- Target "houseLeader1" exists

### Shows if

The option is only shown if:

- Target "houseLeader1" exists

### Effects

- Custom Gui: STH Yellow Option
- ***Behind the scenes:***
  - **Clone a leader:**
    - **Target:** event_target:houseLeader1
    - Class: Commander
    - **Effect:**
      - Set leader flag *"houseLeader:@event_target:houseFaction"*
      - **Target "houseLeader1":**
        - Set leader flag *"silentDeath"*
        - **Kill leader:**
          - Show Notification: **no**
      - Remember this as target *"transferredLeader"*
  - Trigger event [STH_klingon_mechanics.1022](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1022.md)
  - **The source:**
    - Add Medium House Loyalty: **yes**
    - **Random Agreement:**
      - **Where:**
        - **The owner:**
          - Is the same as Target "klingon empire"
        - **Target:**
          - Is the same as The root scope
      - +10 Add Loyalty
    - Set country flag *"great_house_received_gift"* (3 days)
    - Apply opinion modifier *"opinion_we_serve_the_empire"* towards Target "klingon empire"
  - **Every Subject:**
    - **Where:**
      - Is Great House Country: **yes**
      - **Has Relation Flag:**
        - Who: Root.From
        - Flag: HouseAlliance
    - **Random Agreement:**
      - **Where:**
        - **The owner:**
          - Is the same as Target "klingon empire"
        - **Target:**
          - Is the same as The root scope
      - +5 Add Loyalty
    - **Randomly choose one of:**
      - **95:**
      - **5:**
        - Klingon Houses Loyalty Update: **yes**
  - **Every Subject:**
    - **Where:**
      - Is Great House Country: **yes**
      - **Has Relation Flag:**
        - Who: Root.From
        - Flag: HouseFeud
    - **Random Agreement:**
      - **Where:**
        - **The owner:**
          - Is the same as Target "klingon empire"
        - **Target:**
          - Is the same as The root scope
      - -15 Add Loyalty
    - **Randomly choose one of:**
      - **60:**
      - **40:**
        - Klingon Houses Loyalty Update: **yes**

### Triggers events

- [\[FromFrom.GetName\]'s Commission](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1022.md) (`STH_klingon_mechanics.1022`)

### Flags set

`great_house_received_gift`, `houseLeader:@event_target:houseFaction`, `silentDeath`

## Option 3 of 5: Recruit \[houseLeader2.GetName\].

Button text key: `STH_klingon_mechanics.1021.c`

### Requires

The option can only be picked if:

- Target "houseLeader2" exists

### Shows if

The option is only shown if:

- Target "houseLeader2" exists

### Effects

- Custom Gui: STH Yellow Option
- ***Behind the scenes:***
  - **Clone a leader:**
    - **Target:** event_target:houseLeader2
    - Class: Commander
    - **Effect:**
      - Set leader flag *"houseLeader:@event_target:houseFaction"*
      - **Target "houseLeader2":**
        - Set leader flag *"silentDeath"*
        - **Kill leader:**
          - Show Notification: **no**
      - Remember this as target *"transferredLeader"*
  - Trigger event [STH_klingon_mechanics.1022](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1022.md)
  - **The source:**
    - **Random Agreement:**
      - **Where:**
        - **The owner:**
          - Is the same as Target "klingon empire"
        - **Target:**
          - Is the same as The root scope
      - +10 Add Loyalty
    - Set country flag *"great_house_received_gift"* (3 days)
    - Apply opinion modifier *"opinion_we_serve_the_empire"* towards Target "klingon empire"
  - **Every Subject:**
    - **Where:**
      - Is Great House Country: **yes**
      - **Has Relation Flag:**
        - Who: Root.From
        - Flag: HouseAlliance
    - **Random Agreement:**
      - **Where:**
        - **The owner:**
          - Is the same as Target "klingon empire"
        - **Target:**
          - Is the same as The root scope
      - +5 Add Loyalty
    - **Randomly choose one of:**
      - **95:**
      - **5:**
        - Klingon Houses Loyalty Update: **yes**
  - **Every Subject:**
    - **Where:**
      - Is Great House Country: **yes**
      - **Has Relation Flag:**
        - Who: Root.From
        - Flag: HouseFeud
    - **Random Agreement:**
      - **Where:**
        - **The owner:**
          - Is the same as Target "klingon empire"
        - **Target:**
          - Is the same as The root scope
      - -15 Add Loyalty
    - **Randomly choose one of:**
      - **60:**
      - **40:**
        - Klingon Houses Loyalty Update: **yes**

### Triggers events

- [\[FromFrom.GetName\]'s Commission](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1022.md) (`STH_klingon_mechanics.1022`)

### Flags set

`great_house_received_gift`, `houseLeader:@event_target:houseFaction`, `silentDeath`

## Option 4 of 5: Recruit \[houseLeader3.GetName\].

Button text key: `STH_klingon_mechanics.1021.d`

### Requires

The option can only be picked if:

- Target "houseLeader3" exists

### Shows if

The option is only shown if:

- Target "houseLeader3" exists

### Effects

- Custom Gui: STH Yellow Option
- ***Behind the scenes:***
  - **Clone a leader:**
    - **Target:** event_target:houseLeader3
    - Class: Commander
    - **Effect:**
      - Set leader flag *"houseLeader:@event_target:houseFaction"*
      - **Target "houseLeader3":**
        - Set leader flag *"silentDeath"*
        - **Kill leader:**
          - Show Notification: **no**
      - Remember this as target *"transferredLeader"*
  - Trigger event [STH_klingon_mechanics.1022](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1022.md)
  - **The source:**
    - **Random Agreement:**
      - **Where:**
        - **The owner:**
          - Is the same as Target "klingon empire"
        - **Target:**
          - Is the same as The root scope
      - +10 Add Loyalty
    - Set country flag *"great_house_received_gift"* (3 days)
    - Apply opinion modifier *"opinion_we_serve_the_empire"* towards Target "klingon empire"
  - **Every Subject:**
    - **Where:**
      - Is Great House Country: **yes**
      - **Has Relation Flag:**
        - Who: Root.From
        - Flag: HouseAlliance
    - **Random Agreement:**
      - **Where:**
        - **The owner:**
          - Is the same as Target "klingon empire"
        - **Target:**
          - Is the same as The root scope
      - +5 Add Loyalty
    - **Randomly choose one of:**
      - **95:**
      - **5:**
        - Klingon Houses Loyalty Update: **yes**
  - **Every Subject:**
    - **Where:**
      - Is Great House Country: **yes**
      - **Has Relation Flag:**
        - Who: Root.From
        - Flag: HouseFeud
    - **Random Agreement:**
      - **Where:**
        - **The owner:**
          - Is the same as Target "klingon empire"
        - **Target:**
          - Is the same as The root scope
      - -15 Add Loyalty
    - **Randomly choose one of:**
      - **60:**
      - **50:**
        - Klingon Houses Loyalty Update: **yes**

### Triggers events

- [\[FromFrom.GetName\]'s Commission](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1022.md) (`STH_klingon_mechanics.1022`)

### Flags set

`great_house_received_gift`, `houseLeader:@event_target:houseFaction`, `silentDeath`

## Option 5 of 5: Back.

Button text key: `STH_klingon_mechanics.1021.z`

### Effects

- Custom Gui: STH Yellow Option
- ***Behind the scenes:***
  - Trigger event [STH_klingon_mechanics.1010](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md)

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`)

## Triggered By (2)

Events that fire this event:

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1020.md) (`STH_klingon_mechanics.1020`) - via option 2 "Recruit a \[greatHouseCountry1.GetName\] warrior.", option 3 "Recruit a \[greatHouseCountry2.GetName\] warrior.", option 4 "Recruit a \[greatHouseCountry3.GetName\] warrior."
- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1021.md) (`STH_klingon_mechanics.1021`) - via option 1 "Refresh list."

## Triggers (3)

Events this event fires:

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`) - from option 5
- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1021.md) (`STH_klingon_mechanics.1021`) - from option 1
- [\[FromFrom.GetName\]'s Commission](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1022.md) (`STH_klingon_mechanics.1022`) - from option 2, option 3, option 4

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`)
- depth 1: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1600.md) (`STH_klingon_mechanics.1600`)
- depth 2: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`)
- depth 3: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1021.md) (`STH_klingon_mechanics.1021`) <- **this event**

## Flags set by this event

`great_house_received_gift`, `houseLeader:@event_target:houseFaction`, `houseSecondLeader`, `silentDeath`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
