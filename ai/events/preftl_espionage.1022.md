# \[rogue_agent_planet.GetName\]: Rogue Agent Eliminated

- **Type:** Event
- **ID:** `preftl_espionage.1022`
- **Listed in:** [Events > preftl_espionage](https://www.stnewhorizons.org/ai/events/groups/preftl-espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1022](https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1022)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `preftl_espionage` (faction: generic, category: misc, 21 events)
- **Title:** \[rogue_agent_planet.GetName\]: Rogue Agent Eliminated (text key `observation.3114.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `GFX_evt_burning_settlement` ([image](https://www.stnewhorizons.org/pictures/burning_settlement.webp))
- **Source file:** `first_contact_dlc_espionage_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The captain of the \[Root.GetName\] has reported a successful fire mission, with several confirmed hits on the primary target. Although no body has been recovered, no living thing within the city block that was targeted could have survived the firepower unleashed upon it.

The media appears to be picking up on the story our infiltration cells have been feeding them: a sudden meteor shower that struck a densely populated urban zone. Very tragic.

**Condition** (this text is used if):

- **FROMFROM:**
  - Has Awareness: fewer than 30

## Description variant 2 of 2

The captain of the \[Root.GetName\] has reported a successful fire mission, with several confirmed hits on the primary target. Although no body has been recovered, no living thing within the city block that was targeted could have survived the firepower unleashed upon it.

The cover story elaborated by our agents about a sudden meteor strike, however, has failed to convince the locals. While the media has been repeating the story, more official reports suggest the matter is being blamed on 'unexplained extraterrestrial phenomena.'

**Condition** (this text is used if):

- **FROMFROM:**
  - Has Awareness: at least 30

## Trigger Conditions

The event can only fire if:

- Target "rogue agent country" exists
- **Target "rogue agent planet":**
  - Has Observation Outpost: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **FROMFROM:**
    - Has Awareness: more than 30
- **Then do:**
  - **FROMFROM:**
    - +10 Add Awareness

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- **Target "rogue agent country":**
  - Remove country flag *"ongoing_preftl_espionage_chain"*

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
