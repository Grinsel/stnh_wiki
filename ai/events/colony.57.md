# Defeat on \[From.From.GetName\]!

- **Type:** Event
- **ID:** `colony.57`
- **Listed in:** [Events > colony](https://www.stnewhorizons.org/ai/events/groups/colony.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=colony&selectedEvent=colony.57](https://www.stnewhorizons.org/events.html?namespace=colony&selectedEvent=colony.57)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `colony` (faction: generic, category: colony, 16 events)
- **Title:** Defeat on \[From.From.GetName\]! (text key `colony.57.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `GFX_evt_burning_settlement` ([image](https://www.stnewhorizons.org/pictures/burning_settlement.webp))
- **Source file:** `colony_events.txt`

## Description

Our forces have been decimated on \[From.From.GetName\], and the \[Root.Owner.GetSubMantleLower\] aliens have taken full control over all of our settlements! They are using one of our own satellites to send a message to us.

## Trigger Conditions

The event can only fire if:

- Country flag *"subterranean_invasion_country"* is set
- **FROMFROM:**
  - Has Carrier Flag: Subterranean Invasion Planet
- **The source:**
  - Country type is **Adversary**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"subterranean_invasion_country"*
- Remember this as target *"subterranean_former_planet_owner"*
- **The source:**
  - Remember this as target *"subterranean_nation"*
  - **Owner Species:**
    - Remember this as target *"subterranean_species"*
- **The source's source:**
  - **Create a new country:**
    - Name: NAME Subterranean Empire
    - Species: Event Target:Subterranean Species
    - Type: Fail text
    - Auto Delete: **yes**
    - **Ethos:**
      - Ethic: Fanatic Militarist
      - Ethic: Authoritarian
    - Authority:
    - Civics:
    - **Flag:**
      - **Icon:**
        - Category: Zoological
        - File: Flag Zoological 10.Dds
      - **Background:**
        - Category: Backgrounds
        - File: New Dawn.Dds
      - **Colors:**
        - red
        - black
        - null
        - null
  - **The newly created country:**
    - **Set Relation Flag:**
      - Who: Event Target:Subterranean Former Planet Owner
      - Flag: Subwar
    - Set country flag *"subterranean_empire"*
    - Establish Communications No Message: Event Target:Subterranean Former Planet Owner
    - Remember this as target *"subterranean_empire"*
    - **Owner Species:**
      - Remember this as target *"subterranean_species"*
- **The source:**
  - Destroy country: yes
- **FROMFROM:**
  - Remove planet flag *"subterranean_invasion_planet"*
  - Remember this as target *"conquered_planet"*
  - Transfer ownership to: Target "subterranean empire"
  - **If the following is true:**
    - Pops on planet: more than 200
  - **Then do:**
    - **Random Owned Pop Group:**
      - Kill Single Pop: **yes**
  - **If the following is true:**
    - Pops on planet: more than 100
  - **Then do:**
    - **Random Owned Pop Group:**
      - Kill Single Pop: **yes**
  - **Create Pop Group:**
    - Species: Event Target:Subterranean Species
  - **Create Pop Group:**
    - Species: Event Target:Subterranean Species
  - **Create a new army:**
    - Name: NAME Loot-Equipped Army
    - Owner: Event Target:Subterranean Empire
    - Species: Event Target:Subterranean Species
    - Type: Defense Army
  - **Create a new army:**
    - Name: NAME Loot-Equipped Army
    - Owner: Event Target:Subterranean Empire
    - Species: Event Target:Subterranean Species
    - Type: Defense Army
  - **The star system:**
    - **If the following is true:**
      - starbase exists
    - **Then do:**
      - **Starbase:**
        - Transfer ownership to: Target "subterranean empire"

## Options (1)

1. On screen.

## Option 1 of 1: On screen.

Button text key: `ONSCREEN`

### Effects

- End event chain: *"subterranean_civilization_chain"*
- Trigger event [colony.58](https://www.stnewhorizons.org/ai/events/colony.58.md)

### Triggers events

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/colony.58.md) (`colony.58`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_colony_defenders_lose`

## Triggers (1)

Events this event fires:

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/colony.58.md) (`colony.58`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Defeat on \[From.From.GetName\]!](https://www.stnewhorizons.org/ai/events/colony.57.md) (`colony.57`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Defeat on \[From.From.GetName\]!](https://www.stnewhorizons.org/ai/events/colony.57.md) (`colony.57`) <- **this event**
- depth 1: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/colony.58.md) (`colony.58`)

## Flags set by this event

`subterranean_empire`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
