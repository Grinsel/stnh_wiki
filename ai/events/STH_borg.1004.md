# Unicomplex Reclamation

- **Type:** Event
- **ID:** `STH_borg.1004`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.1004](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.1004)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** Unicomplex Reclamation (text key `STH_borg.1004.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgUnicomplex1` ([image](https://www.stnewhorizons.org/pictures/borgUnicomplex1.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

The recent capture of \[FromFrom.GetName\] cannot be sustained so long as the Unicomplex remains intact. Too many security systems may lie dormant before potentially assimilating our personnel aboard the facility.

To eliminate this risk we must demolish \[From.GetName\]. We can do so in a way that will maximise our recovered resource potential, or in a way that will increase reverse-engineering potential from the remaining Borg technology.

## Trigger Conditions

The event can only fire if:

- **None of the following:**
  - Country flag *"plundered_unimatrix\_"* is set
  - *@FROM = true*
- **The source:**
  - **None of these:**
    - Planet flag *"sth_borg_unicomplex_reclamation_complete"* is set
    - Has Carrier Flag: Sth Borg Unicomplex Reclamation Complete

## Options (2)

1. Recover resources.
2. Preserve technology.

## Option 1 of 2: Recover resources.

Button text key: `STH_borg.1004.a`

### Effects

- Medium Economy Bundle: **yes**
- **If the following is true:**
  - Has Relic: Skull of Borg Queen
- **Then do:**
  - Gain Energy Credits +5000, Engineering Research +2000
- **Otherwise:**
  - Add Relic: Skull of Borg Queen
- Set country flag *"plundered_unimatrix\_"*
- *@FROM = true*

### Flags set

`plundered_unimatrix_`

## Option 2 of 2: Preserve technology.

Button text key: `STH_borg.1004.b`

### Effects

- **Large Scaling Research Reward:**
  - Research Type: Engineering Research
- **Medium Scaling Research Reward:**
  - Research Type: Physics Research
- **If the following is true:**
  - Has Relic: Skull of Borg Queen
- **Then do:**
  - Gain Energy Credits +5000, Engineering Research +2000
- **Otherwise:**
  - Add Relic: Skull of Borg Queen
- Set country flag *"plundered_unimatrix\_"*
- *@FROM = true*

### Flags set

`plundered_unimatrix_`

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set planet flag *"sth_borg_unicomplex_reclamation_complete"*
  - Set Carrier Flag: Sth Borg Unicomplex Reclamation Complete
  - **The star system:**
    - **Every System Ambient Object:**
      - **Where:**
        - Has Ambient Object Flag: UnicomplexAmbientFor:@From
      - Destroy Ambient Object: This
  - **If the following is true:**
    - Has active modifier **Main Unicomplex**
  - **Then do:**
    - Remove modifier **"Main Unicomplex"**
  - Remove Carrier Flag: Borg Unicomplex Expansion 1
  - Remove Carrier Flag: Borg Unicomplex Expansion 2
  - Remove Carrier Flag: Borg Unicomplex Expansion 3
  - Remove Carrier Flag: UnicomplexBlue
  - Remove Carrier Flag: UnicomplexYellow
  - Remove Carrier Flag: UnicomplexOrange
  - Remove Carrier Flag: UnicomplexGreen
  - Clear Deposits: **yes**
  - **If the following is true:**
    - Is a colony
  - **Then do:**
    - Remove All Buildings: **yes**
    - Remove All Districts: **yes**
    - Destroy Colony: **yes**
  - Change Pc: Broken Planet

## Flags set by this event

`plundered_unimatrix_`, `sth_borg_unicomplex_reclamation_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
