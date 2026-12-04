# What is rightfully ours

- **Type:** Event
- **ID:** `STH_traditions.80`
- **Listed in:** [Events > STH_traditions](https://www.stnewhorizons.org/ai/events/groups/sth-traditions.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_traditions&selectedEvent=STH_traditions.80](https://www.stnewhorizons.org/events.html?namespace=STH_traditions&selectedEvent=STH_traditions.80)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_traditions` (faction: generic, category: misc, 22 events)
- **Title:** What is rightfully ours (text key `STH_traditions.80.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_groundBattle1` ([image](https://www.stnewhorizons.org/pictures/groundBattle1.webp))
- **Source file:** `STH_tradition_events.txt`

## Description

For too long our neighbours have converted our territory and claimed worlds that should be right belong to us. Our governing body has granted us the chance to right this wrong and place a casus belli against them.

## Trigger Conditions

The event can only fire if:

- Has Active Tradition: Righteous minds OR Has adopted tradition **Righteous minds**
- **None of these:**
  - Country flag *"tradition_80_cooldown"* is set
  - Country flag *"united_federation_of_planets"* is set
  - Is an Earth story empire
  - Is Any Starfleet Empire: **yes**
  - Has **Pacifist** ethic
  - Has **Fanatic Pacifist** ethic

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Neighbor Country:**
  - **Where:**
    - **None of these:**
      - Country flag *"tradition_80_2"* is set
      - Country flag *"tradition_80_3"* is set
      - Country flag *"tradition_80_4"* is set
      - Country flag *"tradition_80_5"* is set
  - Set country flag *"tradition_80_1"* (3 days)
  - Remember this as target *"tradition_80_1"*
- **Random Neighbor Country:**
  - **Where:**
    - **None of these:**
      - Country flag *"tradition_80_1"* is set
      - Country flag *"tradition_80_3"* is set
      - Country flag *"tradition_80_4"* is set
      - Country flag *"tradition_80_5"* is set
  - Set country flag *"tradition_80_2"* (3 days)
  - Remember this as target *"tradition_80_2"*
- **Random Neighbor Country:**
  - **Where:**
    - **None of these:**
      - Country flag *"tradition_80_1"* is set
      - Country flag *"tradition_80_2"* is set
      - Country flag *"tradition_80_4"* is set
      - Country flag *"tradition_80_5"* is set
  - Set country flag *"tradition_80_3"* (3 days)
  - Remember this as target *"tradition_80_3"*
- **Random Neighbor Country:**
  - **Where:**
    - **None of these:**
      - Country flag *"tradition_80_1"* is set
      - Country flag *"tradition_80_2"* is set
      - Country flag *"tradition_80_3"* is set
      - Country flag *"tradition_80_5"* is set
  - Set country flag *"tradition_80_4"* (3 days)
  - Remember this as target *"tradition_80_4"*
- **Random Neighbor Country:**
  - **Where:**
    - **None of these:**
      - Country flag *"tradition_80_1"* is set
      - Country flag *"tradition_80_2"* is set
      - Country flag *"tradition_80_3"* is set
      - Country flag *"tradition_80_4"* is set
  - Set country flag *"tradition_80_5"* (3 days)
  - Remember this as target *"tradition_80_5"*

## Options (6)

1. Target \[tradition_80_1.GetName\].
2. Target \[tradition_80_2.GetName\].
3. Target \[tradition_80_3.GetName\].
4. Target \[tradition_80_4.GetName\].
5. Target \[tradition_80_5.GetName\].
6. Not right now.

## Option 1 of 6: Target \[tradition_80_1.GetName\].

Button text key: `STH_traditions.80.a`

### Shows if

The option is only shown if:

- Target "tradition 80 1" exists

### Effects

- Set country flag *"tradition_80_cooldown"* (2000 days)
- **Add Casus Belli:**
  - Type: Cb Rightfully Ours
  - Who: Event Target:Tradition 80 1
  - `days = 1800`
- Set country flag *"rightfully_ours_country"* (1800 days)
- **Target "tradition 80 1":**
  - Set country flag *"rightfully_ours_target"* (1800 days)

### Flags set

`rightfully_ours_country`, `rightfully_ours_target`, `tradition_80_cooldown`

## Option 2 of 6: Target \[tradition_80_2.GetName\].

Button text key: `STH_traditions.80.b`

### Shows if

The option is only shown if:

- Target "tradition 80 2" exists

### Effects

- Set country flag *"tradition_80_cooldown"* (2000 days)
- **Add Casus Belli:**
  - Type: Cb Rightfully Ours
  - Who: Event Target:Tradition 80 2
  - `days = 1800`
- Set country flag *"rightfully_ours_country"* (1800 days)
- **Target "tradition 80 2":**
  - Set country flag *"rightfully_ours_target"* (1800 days)

### Flags set

`rightfully_ours_country`, `rightfully_ours_target`, `tradition_80_cooldown`

## Option 3 of 6: Target \[tradition_80_3.GetName\].

Button text key: `STH_traditions.80.c`

### Shows if

The option is only shown if:

- Target "tradition 80 3" exists

### Effects

- Set country flag *"tradition_80_cooldown"* (2000 days)
- **Add Casus Belli:**
  - Type: Cb Rightfully Ours
  - Who: Event Target:Tradition 80 3
  - `days = 1800`
- Set country flag *"rightfully_ours_country"* (1800 days)
- **Target "tradition 80 3":**
  - Set country flag *"rightfully_ours_target"* (1800 days)

### Flags set

`rightfully_ours_country`, `rightfully_ours_target`, `tradition_80_cooldown`

## Option 4 of 6: Target \[tradition_80_4.GetName\].

Button text key: `STH_traditions.80.d`

### Shows if

The option is only shown if:

- Target "tradition 80 4" exists

### Effects

- Set country flag *"tradition_80_cooldown"* (2000 days)
- **Add Casus Belli:**
  - Type: Cb Rightfully Ours
  - Who: Event Target:Tradition 80 4
  - `days = 1800`
- Set country flag *"rightfully_ours_country"* (1800 days)
- **Target "tradition 80 4":**
  - Set country flag *"rightfully_ours_target"* (1800 days)

### Flags set

`rightfully_ours_country`, `rightfully_ours_target`, `tradition_80_cooldown`

## Option 5 of 6: Target \[tradition_80_5.GetName\].

Button text key: `STH_traditions.80.e`

### Shows if

The option is only shown if:

- Target "tradition 80 5" exists

### Effects

- Set country flag *"tradition_80_cooldown"* (2000 days)
- **Add Casus Belli:**
  - Type: Cb Rightfully Ours
  - Who: Event Target:Tradition 80 5
  - `days = 1800`
- Set country flag *"rightfully_ours_country"* (1800 days)
- **Target "tradition 80 5":**
  - Set country flag *"rightfully_ours_target"* (1800 days)

### Flags set

`rightfully_ours_country`, `rightfully_ours_target`, `tradition_80_cooldown`

## Option 6 of 6: Not right now.

Button text key: `STH_traditions.80.f`

### Effects

- Set country flag *"tradition_80_cooldown"* (2000 days)

### Flags set

`tradition_80_cooldown`

## Flags set by this event

`rightfully_ours_country`, `rightfully_ours_target`, `tradition_80_1`, `tradition_80_2`, `tradition_80_3`, `tradition_80_4`, `tradition_80_5`, `tradition_80_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
