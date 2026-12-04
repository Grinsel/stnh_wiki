# Award Titles and Honours

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.103`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.103](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.103)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** Award Titles and Honours (text key `STH_klingon_mechanics_new.103.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_mechanics2.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

As loyal servants of the \[Root.Owner.GetName\], the \[factionCountryTemp.GetName\] stands ready to accept any responsibility for upholding the honour of any order, or the defence of any you see fit.

## Description variant 2 of 3

So you wish to honour the \[Root.GetName\]? Very well, what will it be?

## Description variant 3 of 3

Epetai, this may not be wise. While I have no doubt that the \[Root.GetName\] deserves these honours, the other Great Houses may not be so willing to agree.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"factionCountryEngaged"* is set
  - Remember this as target *"factionCountryTemp"*
- **Pick a random country:**
  - **Where:**
    - Is Great House Country: **yes**
    - **Not:** Is the same as Target "factionCountryTemp"
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `add = 100`
      - **Opinion Level:**
        - Who: Event Target:FactionCountryTemp
        - Level: at least good
  - Remember this as target *"unhappyTargetCountry"*
- **Random Subject:**
  - **Where:**
    - Is Great House Country: **yes**
    - **None of these:**
      - Is the same as Target "factionCountryTemp"
      - Is the same as Target "unhappyTargetCountry"
      - **Has Relation Flag:**
        - Who: Event Target:FactionCountryTemp
        - Flag: HouseAlliance
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `add = 100`
      - **Opinion Level:**
        - Who: Event Target:FactionCountryTemp
        - Level: at most neutral
    - **Modifier:**
      - `add = 1000`
      - **Has Relation Flag:**
        - Who: Event Target:FactionCountryTemp
        - Flag: HouseFeud
  - Remember this as target *"happyTargetCountry"*
- **Random Subject:**
  - **Where:**
    - Has active modifier **We claim the Torch of G'Boj! The Torch illuminates the darkness whence all other lights go out.**
  - Remember this as target *"torch_of_gboj_owner"*
- **Random Subject:**
  - **Where:**
    - Has active modifier **We claim the Hand of Kull! This weapon was once wielded by Kull, one of Kahless's greatest warriors.**
  - Remember this as target *"hand_of_kull_owner"*
- **Random Subject:**
  - **Where:**
    - Has active modifier **We claim the Sabak's Armour! This armour was worn by Sabak, one of Kahless's staunchest defenders.**
  - Remember this as target *"sabaks_armour_owner"*
- **Random Subject:**
  - **Where:**
    - Has active modifier **The Yan-Isleth, or Brotherhood of the Sword, are an elite Klingon division who will protect the Klingon chancellor with their lives.**
  - Remember this as target *"yan_isleth_owner"*
- **Random Subject:**
  - **Where:**
    - Has active modifier **The Order of the Bat'leth is an exclusive Klingon group, a status awarded to warriors who had distinguished themselves in battle. Their battlehardened veterans serve the Empire loyally.**
  - Remember this as target *"order_of_the_batleth_owner"*
- **Random Subject:**
  - **Where:**
    - Has active modifier **The Order of Basai is the name given to the master poets and storytellers amongst the Klingon people. Their passion and gift for telling tales of glory affords them great respect from fellow Klingons.**
  - Remember this as target *"order_of_basai_owner"*

## Options (14)

1. Bestow the Torch of G'boj relic.
2. Reclaim the Torch of G'boj relic.
3. Bestow the Hand of Kull relic.
4. Reclaim the Hand of Kull relic.
5. Bestow the Armour of Sabak relic.
6. Reclaim the Armour of Sabak relic.
7. Bestow oversight of the Yan-Isleth.
8. Reclaim oversight of the Yan-Isleth.
9. Bestow oversight of the Order of the Bat'leth.
10. Reclaim oversight of the Order of the Bat'leth.
11. Bestow oversight of the Order of Basai.
12. Reclaim oversight of the Order of Basai.
13. Back.
14. Close channel.

## Option 1 of 14: Bestow the Torch of G'boj relic.

Button text key: `STH_klingon_mechanics.103.a`

### Requires

The option can only be picked if:

- **The owner:**
  - Has Unity: Amount: at least 100

### Shows if

The option is only shown if:

- Has Relic: Torch of G'boj

### Effects

- Custom Gui: STH Yellow Option
- **The owner:**
  - Medium Fixed Unity Cost: **yes**
  - **If the following is true:**
    - Has Relic: Torch of G'boj
  - **Then do:**
    - Remove Relic: Torch of G'boj
- ***Behind the scenes:***
  - **Target "factionCountryTemp":**
    - Apply modifier **"We claim the Torch of G'Boj! The Torch illuminates the darkness whence all other lights go out."**
    - Set country flag *"great_house_received_gift"* (3 days)
    - Apply opinion modifier *"opinion_add_artifact_gboj"* towards Target "klingon empire"
    - Apply opinion modifier *"opinion_bestowed_klingon_title"* towards Target "klingon empire"
- **Random Agreement:**
  - **Where:**
    - **The owner:**
      - Is the same as Target "klingon empire"
    - **Target:**
      - Is the same as Target "factionCountryTemp"
  - +10 Add Loyalty
- **If the following is true:**
  - Target "happyTargetCountry" exists
- **Then do:**
  - **Target "happyTargetCountry":**
    - Apply opinion modifier *"opinion_house_ally_honoured"* towards Target "klingon empire"
    - Apply opinion modifier *"opinion_house_ally_awarded"* towards Target "factionCountryTemp"
- **If the following is true:**
  - Target "unhappyTargetCountry" exists
- **Then do:**
  - **Target "unhappyTargetCountry":**
    - Apply opinion modifier *"opinion_house_awarded_a_rival"* towards Target "klingon empire"
    - Apply opinion modifier *"opinion_house_rival_awarded"* towards Target "factionCountryTemp"

### Flags set

`great_house_received_gift`

## Option 2 of 14: Reclaim the Torch of G'boj relic.

Button text key: `STH_klingon_mechanics.103.a.disable`

### Shows if

The option is only shown if:

- **Target "factionCountryTemp":**
  - Has active modifier **We claim the Torch of G'Boj! The Torch illuminates the darkness whence all other lights go out.**

### Effects

- Custom Gui: STH Yellow Option
- **The owner:**
  - **If the following is true:**
    - **Not:** Has Relic: Torch of G'boj
  - **Then do:**
    - Add Relic: Torch of G'boj
- ***Behind the scenes:***
  - **Target "factionCountryTemp":**
    - Remove modifier **"We claim the Torch of G'Boj! The Torch illuminates the darkness whence all other lights go out."**
    - Set country flag *"great_house_received_gift"* (3 days)
    - Apply opinion modifier *"opinion_remove_artifact_gboj"* towards Target "klingon empire"
    - Apply opinion modifier *"opinion_stripped_klingon_title"* towards Target "klingon empire"
- **Random Agreement:**
  - **Where:**
    - **The owner:**
      - Is the same as Target "klingon empire"
    - **Target:**
      - Is the same as Target "factionCountryTemp"
  - -25 Add Loyalty
- **If the following is true:**
  - Target "happyTargetCountry" exists
- **Then do:**
  - **Target "happyTargetCountry":**
    - Apply opinion modifier *"opinion_house_stripped_ally"* towards Target "klingon empire"
- **If the following is true:**
  - Target "unhappyTargetCountry" exists
- **Then do:**
  - **Target "unhappyTargetCountry":**
    - Apply opinion modifier *"opinion_house_stripped_rival"* towards Target "klingon empire"

### Flags set

`great_house_received_gift`

## Option 3 of 14: Bestow the Hand of Kull relic.

Button text key: `STH_klingon_mechanics.103.b`

### Requires

The option can only be picked if:

- **The owner:**
  - Has Unity: Amount: at least 50

### Shows if

The option is only shown if:

- Has Relic: Hand of Kull

### Effects

- Custom Gui: STH Yellow Option
- **The owner:**
  - Small Fixed Unity Cost: **yes**
  - **If the following is true:**
    - Has Relic: Hand of Kull
  - **Then do:**
    - Remove Relic: Hand of Kull
- ***Behind the scenes:***
  - **Target "factionCountryTemp":**
    - Apply modifier **"We claim the Hand of Kull! This weapon was once wielded by Kull, one of Kahless's greatest warriors."**
    - Add Relic: Hand of Kull
    - Set country flag *"great_house_received_gift"* (3 days)
    - Apply opinion modifier *"opinion_add_artifact_kull"* towards Target "klingon empire"
- **Random Agreement:**
  - **Where:**
    - **The owner:**
      - Is the same as Target "klingon empire"
    - **Target:**
      - Is the same as Target "factionCountryTemp"
  - +10 Add Loyalty
- **If the following is true:**
  - Target "happyTargetCountry" exists
- **Then do:**
  - **Target "happyTargetCountry":**
    - Apply opinion modifier *"opinion_house_ally_honoured"* towards Target "klingon empire"
    - Apply opinion modifier *"opinion_house_ally_awarded"* towards Target "factionCountryTemp"
- **If the following is true:**
  - Target "unhappyTargetCountry" exists
- **Then do:**
  - **Target "unhappyTargetCountry":**
    - Apply opinion modifier *"opinion_house_awarded_a_rival"* towards Target "klingon empire"
    - Apply opinion modifier *"opinion_house_rival_awarded"* towards Target "factionCountryTemp"

### Flags set

`great_house_received_gift`

## Option 4 of 14: Reclaim the Hand of Kull relic.

Button text key: `STH_klingon_mechanics.103.b.disable`

### Shows if

The option is only shown if:

- **Target "factionCountryTemp":**
  - Has active modifier **We claim the Hand of Kull! This weapon was once wielded by Kull, one of Kahless's greatest warriors.**

### Effects

- Custom Gui: STH Yellow Option
- **The owner:**
  - **If the following is true:**
    - **Not:** Has Relic: Hand of Kull
  - **Then do:**
    - Add Relic: Hand of Kull
- ***Behind the scenes:***
  - **Target "factionCountryTemp":**
    - Remove modifier **"We claim the Hand of Kull! This weapon was once wielded by Kull, one of Kahless's greatest warriors."**
    - Remove Relic: Hand of Kull
    - Apply opinion modifier *"opinion_stripped_klingon_title"* towards Target "klingon empire"
    - Apply opinion modifier *"opinion_remove_artifact_kull"* towards Target "klingon empire"
- **Random Agreement:**
  - **Where:**
    - **The owner:**
      - Is the same as Target "klingon empire"
    - **Target:**
      - Is the same as Target "factionCountryTemp"
  - -25 Add Loyalty
- **If the following is true:**
  - Target "happyTargetCountry" exists
- **Then do:**
  - **Target "happyTargetCountry":**
    - Apply opinion modifier *"opinion_house_stripped_ally"* towards Target "klingon empire"
- **If the following is true:**
  - Target "unhappyTargetCountry" exists
- **Then do:**
  - **Target "unhappyTargetCountry":**
    - Apply opinion modifier *"opinion_house_stripped_rival"* towards Target "klingon empire"

## Option 5 of 14: Bestow the Armour of Sabak relic.

Button text key: `STH_klingon_mechanics.103.c`

### Requires

The option can only be picked if:

- **The owner:**
  - Has Unity: Amount: at least 50
- **Not:** Target "sabaks armour owner" exists

### Shows if

The option is only shown if:

- Has Relic: Sabak's Armour

### Effects

- Custom Gui: STH Yellow Option
- Small Fixed Unity Cost: **yes**
- **If the following is true:**
  - Has Relic: Sabak's Armour
- **Then do:**
  - Remove Relic: Sabak's Armour
- ***Behind the scenes:***
  - **Target "factionCountryTemp":**
    - Apply modifier **"We claim the Sabak's Armour! This armour was worn by Sabak, one of Kahless's staunchest defenders."**
    - Set country flag *"great_house_received_gift"* (3 days)
    - Apply opinion modifier *"opinion_add_artifact_sabaks"* towards Target "klingon empire"
- **Random Agreement:**
  - **Where:**
    - **The owner:**
      - Is the same as Target "klingon empire"
    - **Target:**
      - Is the same as Target "factionCountryTemp"
  - +10 Add Loyalty
- **If the following is true:**
  - Target "happyTargetCountry" exists
- **Then do:**
  - **Target "happyTargetCountry":**
    - Apply opinion modifier *"opinion_house_ally_honoured"* towards Target "klingon empire"
    - Apply opinion modifier *"opinion_house_ally_awarded"* towards Target "factionCountryTemp"
- **If the following is true:**
  - Target "unhappyTargetCountry" exists
- **Then do:**
  - **Target "unhappyTargetCountry":**
    - Apply opinion modifier *"opinion_house_awarded_a_rival"* towards Target "klingon empire"
    - Apply opinion modifier *"opinion_house_rival_awarded"* towards Target "factionCountryTemp"

### Flags set

`great_house_received_gift`

## Option 6 of 14: Reclaim the Armour of Sabak relic.

Button text key: `STH_klingon_mechanics.103.c.disable`

### Shows if

The option is only shown if:

- **Target "factionCountryTemp":**
  - Has active modifier **We claim the Sabak's Armour! This armour was worn by Sabak, one of Kahless's staunchest defenders.**

### Effects

- Custom Gui: STH Yellow Option
- **The owner:**
  - **If the following is true:**
    - **Not:** Has Relic: Sabak's Armour
  - **Then do:**
    - Add Relic: Sabak's Armour
- ***Behind the scenes:***
  - **Target "factionCountryTemp":**
    - Remove modifier **"We claim the Sabak's Armour! This armour was worn by Sabak, one of Kahless's staunchest defenders."**
    - Apply opinion modifier *"opinion_remove_artifact_sabaks"* towards Target "klingon empire"
    - **If the following is true:**
      - Has Relic: Sabak's Armour
    - **Then do:**
      - Remove Relic: Sabak's Armour
    - Apply opinion modifier *"opinion_stripped_klingon_title"* towards Target "klingon empire"
- **Random Agreement:**
  - **Where:**
    - **The owner:**
      - Is the same as Target "klingon empire"
    - **Target:**
      - Is the same as Target "factionCountryTemp"
  - -10 Add Loyalty
- **If the following is true:**
  - Target "happyTargetCountry" exists
- **Then do:**
  - **Target "happyTargetCountry":**
    - Apply opinion modifier *"opinion_house_stripped_ally"* towards Target "klingon empire"
- **If the following is true:**
  - Target "unhappyTargetCountry" exists
- **Then do:**
  - **Target "unhappyTargetCountry":**
    - Apply opinion modifier *"opinion_house_stripped_rival"* towards Target "klingon empire"

## Option 7 of 14: Bestow oversight of the Yan-Isleth.

Button text key: `STH_klingon_mechanics.103.d`

### Requires

The option can only be picked if:

- **The owner:**
  - Has Unity: Amount: at least 50

### Shows if

The option is only shown if:

- Has Relic: Order of the Basai

### Effects

- Custom Gui: STH Yellow Option
- Small Fixed Unity Cost: **yes**
- **If the following is true:**
  - Has Relic: Order of the Basai
- **Then do:**
  - Remove Relic: Order of the Basai
- ***Behind the scenes:***
  - Apply modifier **"The Order of Basai is the name given to the master poets and storytellers amongst the Klingon people. Their passion and gift for telling tales of glory affords them great respect from fellow Klingons."**
  - **Target "factionCountryTemp":**
    - Add Relic: Order of the Basai
    - Set country flag *"great_house_received_gift"* (3 days)
    - Apply opinion modifier *"opinion_add_artifact_basai"* towards Target "klingon empire"
- **Random Agreement:**
  - **Where:**
    - **The owner:**
      - Is the same as Target "klingon empire"
    - **Target:**
      - Is the same as Target "factionCountryTemp"
  - +10 Add Loyalty
- **If the following is true:**
  - Target "happyTargetCountry" exists
- **Then do:**
  - **Target "happyTargetCountry":**
    - Apply opinion modifier *"opinion_house_ally_honoured"* towards Target "klingon empire"
    - Apply opinion modifier *"opinion_house_ally_awarded"* towards Target "factionCountryTemp"
- **If the following is true:**
  - Target "unhappyTargetCountry" exists
- **Then do:**
  - **Target "unhappyTargetCountry":**
    - Apply opinion modifier *"opinion_house_awarded_a_rival"* towards Target "klingon empire"
    - Apply opinion modifier *"opinion_house_rival_awarded"* towards Target "factionCountryTemp"

### Flags set

`great_house_received_gift`

## Option 8 of 14: Reclaim oversight of the Yan-Isleth.

Button text key: `STH_klingon_mechanics.103.d.disable`

### Shows if

The option is only shown if:

- **Target "factionCountryTemp":**
  - Has active modifier **The Order of Basai is the name given to the master poets and storytellers amongst the Klingon people. Their passion and gift for telling tales of glory affords them great respect from fellow Klingons.**

### Effects

- Custom Gui: STH Yellow Option
- **If the following is true:**
  - **Not:** Has Relic: Order of the Basai
- **Then do:**
  - Add Relic: Order of the Basai
- **Target "factionCountryTemp":**
  - Remove modifier **"The Order of Basai is the name given to the master poets and storytellers amongst the Klingon people. Their passion and gift for telling tales of glory affords them great respect from fellow Klingons."**
  - **If the following is true:**
    - Has Relic: Order of the Basai
  - **Then do:**
    - Remove Relic: Order of the Basai
  - Apply opinion modifier *"opinion_remove_artifact_basai"* towards Target "klingon empire"
  - Apply opinion modifier *"opinion_stripped_klingon_title"* towards Target "klingon empire"
- **Random Agreement:**
  - **Where:**
    - **The owner:**
      - Is the same as Target "klingon empire"
    - **Target:**
      - Is the same as Target "factionCountryTemp"
  - -10 Add Loyalty
- **If the following is true:**
  - Target "happyTargetCountry" exists
- **Then do:**
  - **Target "happyTargetCountry":**
    - Apply opinion modifier *"opinion_house_stripped_ally"* towards Target "klingon empire"
- **If the following is true:**
  - Target "unhappyTargetCountry" exists
- **Then do:**
  - **Target "unhappyTargetCountry":**
    - Apply opinion modifier *"opinion_house_stripped_rival"* towards Target "klingon empire"

## Option 9 of 14: Bestow oversight of the Order of the Bat'leth.

Button text key: `STH_klingon_mechanics.103.e`

### Requires

The option can only be picked if:

- **The owner:**
  - Has Unity: Amount: at least 50

### Shows if

The option is only shown if:

- Has Relic: Order of the Bat'leth

### Effects

- Custom Gui: STH Yellow Option
- Small Fixed Unity Cost: **yes**
- **If the following is true:**
  - Has Relic: Order of the Bat'leth
- **Then do:**
  - Remove Relic: Order of the Bat'leth
- ***Behind the scenes:***
  - **Target "factionCountryTemp":**
    - Apply modifier **"The Order of the Bat'leth is an exclusive Klingon group, a status awarded to warriors who had distinguished themselves in battle. Their battlehardened veterans serve the Empire loyally."**
    - Set country flag *"great_house_received_gift"* (3 days)
    - Add Relic: Order of the Bat'leth
    - Apply opinion modifier *"opinion_add_artifact_batleth"* towards Target "klingon empire"
- **Random Agreement:**
  - **Where:**
    - **The owner:**
      - Is the same as Target "klingon empire"
    - **Target:**
      - Is the same as Target "factionCountryTemp"
  - +20 Add Loyalty
- **If the following is true:**
  - Target "happyTargetCountry" exists
- **Then do:**
  - **Target "happyTargetCountry":**
    - Apply opinion modifier *"opinion_house_ally_honoured"* towards Target "klingon empire"
    - Apply opinion modifier *"opinion_house_ally_awarded"* towards Target "factionCountryTemp"
- **If the following is true:**
  - Target "unhappyTargetCountry" exists
- **Then do:**
  - **Target "unhappyTargetCountry":**
    - Apply opinion modifier *"opinion_house_awarded_a_rival"* towards Target "klingon empire"
    - Apply opinion modifier *"opinion_house_rival_awarded"* towards Target "factionCountryTemp"

### Flags set

`great_house_received_gift`

## Option 10 of 14: Reclaim oversight of the Order of the Bat'leth.

Button text key: `STH_klingon_mechanics.103.e.disable`

### Requires

The option can only be picked if:

- **The owner:**
  - Has Unity: Amount: at least 50

### Shows if

The option is only shown if:

- **Target "factionCountryTemp":**
  - Has active modifier **The Order of the Bat'leth is an exclusive Klingon group, a status awarded to warriors who had distinguished themselves in battle. Their battlehardened veterans serve the Empire loyally.**

### Effects

- Custom Gui: STH Yellow Option
- Small Fixed Unity Cost: **yes**
- **If the following is true:**
  - **Not:** Has Relic: Order of the Bat'leth
- **Then do:**
  - Add Relic: Order of the Bat'leth
- ***Behind the scenes:***
  - **Target "factionCountryTemp":**
    - Remove modifier **"The Order of the Bat'leth is an exclusive Klingon group, a status awarded to warriors who had distinguished themselves in battle. Their battlehardened veterans serve the Empire loyally."**
    - Remove Relic: Order of the Bat'leth
    - Apply opinion modifier *"opinion_remove_artifact_batleth"* towards Target "klingon empire"
    - Apply opinion modifier *"opinion_stripped_klingon_title"* towards Target "klingon empire"
- **Random Agreement:**
  - **Where:**
    - **The owner:**
      - Is the same as Target "klingon empire"
    - **Target:**
      - Is the same as Target "factionCountryTemp"
  - -20 Add Loyalty
- **If the following is true:**
  - Target "happyTargetCountry" exists
- **Then do:**
  - **Target "happyTargetCountry":**
    - Apply opinion modifier *"opinion_house_stripped_ally"* towards Target "klingon empire"
- **If the following is true:**
  - Target "unhappyTargetCountry" exists
- **Then do:**
  - **Target "unhappyTargetCountry":**
    - Apply opinion modifier *"opinion_house_stripped_rival"* towards Target "klingon empire"

## Option 11 of 14: Bestow oversight of the Order of Basai.

Button text key: `STH_klingon_mechanics.103.f`

### Requires

The option can only be picked if:

- **The owner:**
  - Has Unity: Amount: at least 50

### Shows if

The option is only shown if:

- Has Relic: Yan-Isleth

### Effects

- Custom Gui: STH Yellow Option
- Small Fixed Unity Cost: **yes**
- **If the following is true:**
  - Has Relic: Yan-Isleth
- **Then do:**
  - Remove Relic: Yan-Isleth
- ***Behind the scenes:***
  - **Target "factionCountryTemp":**
    - Apply modifier **"The Yan-Isleth, or Brotherhood of the Sword, are an elite Klingon division who will protect the Klingon chancellor with their lives."**
    - Add Relic: Yan-Isleth
    - Set country flag *"great_house_received_gift"* (3 days)
    - Apply opinion modifier *"opinion_add_artifact_isleth"* towards Target "klingon empire"
- **Random Agreement:**
  - **Where:**
    - **The owner:**
      - Is the same as Target "klingon empire"
    - **Target:**
      - Is the same as Target "factionCountryTemp"
  - +15 Add Loyalty
- **If the following is true:**
  - Target "happyTargetCountry" exists
- **Then do:**
  - **Target "happyTargetCountry":**
    - Apply opinion modifier *"opinion_house_ally_honoured"* towards Target "klingon empire"
    - Apply opinion modifier *"opinion_house_ally_awarded"* towards Target "factionCountryTemp"
- **If the following is true:**
  - Target "unhappyTargetCountry" exists
- **Then do:**
  - **Target "unhappyTargetCountry":**
    - Apply opinion modifier *"opinion_house_awarded_a_rival"* towards Target "klingon empire"
    - Apply opinion modifier *"opinion_house_rival_awarded"* towards Target "factionCountryTemp"

### Flags set

`great_house_received_gift`

## Option 12 of 14: Reclaim oversight of the Order of Basai.

Button text key: `STH_klingon_mechanics.103.f.disable`

### Shows if

The option is only shown if:

- **Target "factionCountryTemp":**
  - Has active modifier **The Yan-Isleth, or Brotherhood of the Sword, are an elite Klingon division who will protect the Klingon chancellor with their lives.**

### Effects

- Custom Gui: STH Yellow Option
- **If the following is true:**
  - **Not:** Has Relic: Yan-Isleth
- **Then do:**
  - Add Relic: Yan-Isleth
- ***Behind the scenes:***
  - **Target "factionCountryTemp":**
    - Remove modifier **"The Yan-Isleth, or Brotherhood of the Sword, are an elite Klingon division who will protect the Klingon chancellor with their lives."**
    - Remove Relic: Yan-Isleth
    - Apply opinion modifier *"opinion_remove_artifact_isleth"* towards Target "klingon empire"
    - Apply opinion modifier *"opinion_stripped_klingon_title"* towards Target "klingon empire"
- **Random Agreement:**
  - **Where:**
    - **The owner:**
      - Is the same as Target "klingon empire"
    - **Target:**
      - Is the same as Target "factionCountryTemp"
  - -15 Add Loyalty
- **If the following is true:**
  - Target "happyTargetCountry" exists
- **Then do:**
  - **Target "happyTargetCountry":**
    - Apply opinion modifier *"opinion_house_stripped_ally"* towards Target "klingon empire"
- **If the following is true:**
  - Target "unhappyTargetCountry" exists
- **Then do:**
  - **Target "unhappyTargetCountry":**
    - Apply opinion modifier *"opinion_house_stripped_rival"* towards Target "klingon empire"

## Option 13 of 14: Back.

Button text key: `STH_klingon_mechanics.103.z`

### Effects

- Custom Gui: STH Yellow Option
- Trigger event [STH_klingon_mechanics_new.100](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md)

### Triggers events

- [The \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md) (`STH_klingon_mechanics_new.100`)

## Option 14 of 14: Close channel.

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

- [The \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md) (`STH_klingon_mechanics_new.100`) - via option 4 "Bestow titles and relics."

## Triggers (1)

Events this event fires:

- [The \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md) (`STH_klingon_mechanics_new.100`) - from option 13

## Event Chain

Part of a chain of 46 events linked by triggering. Chain start: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`)
- depth 1: [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md)
- depth 2: [Planet Administration](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.101.md) (`STH_klingon_mechanics_new.101`)
- depth 3: [The \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md) (`STH_klingon_mechanics_new.100`)
- depth 4: [Award Titles and Honours](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.103.md) (`STH_klingon_mechanics_new.103`) <- **this event**

## Flags set by this event

`great_house_received_gift`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
