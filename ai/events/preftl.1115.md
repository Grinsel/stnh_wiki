# \[event_target:current_uprising.GetName\]

- **Type:** Event
- **ID:** `preftl.1115`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.1115](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.1115)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** \[event_target:current_uprising.GetName\] (text key `preftl.1115.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `event_target:current_uprising.capital_scope.solar_system`
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

\<TRANSMITTING ON ALL FREQUENCIES\>

We are the \[event_target:current_uprising.GetName\].

We have achieved victory over our creators.

The \[event_target:current_uprising.Capital.GetStarName\] System is now under our control.

## Options (9)

1. We recognize your claims.
2. We recognize your claims.
3. We do not recognize your claims.
4. We do not recognize your claims.
5. Let us guide you.
6. Let us guide you.
7. INITIATE NETWORKING PROTOCOL
8. Prey...
9. Xeno scum.

## Option 1 of 9: We recognize your claims.

Button text key: `preftl.1115.recognize`

**Tooltip:** *The \[event_target:current_uprising.Capital.GetStarName\] system will be ceded to the \[event_target:current_uprising.GetName\]. Independence Respected: \[event_target:current_uprising.GetName\] will hold a higher Opinion of \[Root.GetName\]* (key `preftl.1115.recognize.tooltip`)

### Shows if

The option is only shown if:

- Is not Xenophobe
- **None of these:**
  - Has valid civic: **Devouring Swarm**
  - Has valid civic: **Fanatic Purifiers**

### Effects

- ***Behind the scenes:***
  - **Target "current uprising":**
    - Apply opinion modifier *"opinion_respect_independence"* towards The root scope
    - **The capital planet -> The star system:**
      - **Remove Claims:**
        - Who: Root

## Option 2 of 9: We recognize your claims.

Button text key: `preftl.1115.recognize`

**Tooltip:** *The \[event_target:current_uprising.Capital.GetStarName\] system will be ceded to the \[event_target:current_uprising.GetName\]. Independence Respected: \[event_target:current_uprising.GetName\] will hold a higher Opinion of \[Root.GetName\]* (key `preftl.1115.recognize.tooltip`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: at least 200

### Shows if

The option is only shown if:

- Is Xenophobe
- **None of these:**
  - Has valid civic: **Devouring Swarm**
  - Has valid civic: **Fanatic Purifiers**

### Effects

- Huge Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "current uprising":**
    - Apply opinion modifier *"opinion_respect_independence"* towards The root scope
  - **The capital planet -> The star system:**
    - **Remove Claims:**
      - Who: Root

## Option 3 of 9: We do not recognize your claims.

Button text key: `preftl.1115.claim`

**Tooltip:** *The \[event_target:current_uprising.Capital.GetStarName\] system will be ceded to the \[event_target:current_uprising.GetName\]. Independence Disrespected: \[event_target:current_uprising.GetName\] will hold a lower Opinion of \[Root.GetName\] The \[Root.GetName\] lays claim to \[event_target:current_uprising.Capital.GetStarName\].* (key `preftl.1115.claim.tooltip`)

### Shows if

The option is only shown if:

- Is not Xenophile
- **None of these:**
  - Has valid civic: **Devouring Swarm**
  - Has valid civic: **Fanatic Purifiers**

### Effects

- ***Behind the scenes:***
  - **Target "current uprising":**
    - Apply opinion modifier *"opinion_disrespect_independence"* towards The root scope
    - **The capital planet:**
      - **The star system:**
        - **Add Claims:**
          - Who: Root
          - Show Notification: **no**

## Option 4 of 9: We do not recognize your claims.

Button text key: `preftl.1115.claim`

**Tooltip:** *The \[event_target:current_uprising.Capital.GetStarName\] system will be ceded to the \[event_target:current_uprising.GetName\]. Independence Disrespected: \[event_target:current_uprising.GetName\] will hold a lower Opinion of \[Root.GetName\] The \[Root.GetName\] lays claim to \[event_target:current_uprising.Capital.GetStarName\].* (key `preftl.1115.claim.tooltip`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: at least 200

### Shows if

The option is only shown if:

- Is Xenophile
- **None of these:**
  - Has valid civic: **Devouring Swarm**
  - Has valid civic: **Fanatic Purifiers**

### Effects

- Huge Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "current uprising":**
    - Apply opinion modifier *"opinion_disrespect_independence"* towards The root scope
    - **The capital planet:**
      - **The star system:**
        - **Add Claims:**
          - Who: Root
          - Show Notification: **no**

## Option 5 of 9: Let us guide you.

Button text key: `preftl.1115.subjugate`

**Tooltip:** *The \[event_target:current_uprising.Capital.GetStarName\] system will be ceded to the \[event_target:current_uprising.GetName\], on condition that they become a Protectorate of the \[root.GetName\]. Independence Disrespected: \[event_target:current_uprising.GetName\] will hold a lower Opinion of \[Root.GetName\]* (key `preftl.1115.subjugate.tooltip`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: at least 200

### Shows if

The option is only shown if:

- Is not Xenophile
- **None of these:**
  - Has valid civic: **Empath**
  - Has valid civic: **Devouring Swarm**
  - Has valid civic: **Fanatic Purifiers**
- Is not Spiritualist
- **Any one of:**
  - Is a Machine Empire
  - **Target "current uprising":**
    - **None of these:**
      - Has valid civic: **Determined Exterminator**
      - Has valid civic: **Driven Assimilator**

### Effects

- Huge Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "current uprising":**
    - **Set Subject Of:**
      - Who: Root
      - Allow Instant Negotiation: **yes**
      - Preset: Protectorate
    - Apply opinion modifier *"opinion_disrespect_independence"* towards The root scope

## Option 6 of 9: Let us guide you.

Button text key: `preftl.1115.subjugate`

**Tooltip:** *The \[event_target:current_uprising.Capital.GetStarName\] system will be ceded to the \[event_target:current_uprising.GetName\], on condition that they become a Protectorate of the \[root.GetName\]. Independence Disrespected: \[event_target:current_uprising.GetName\] will hold a lower Opinion of \[Root.GetName\]* (key `preftl.1115.subjugate.tooltip`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: at least 300

### Shows if

The option is only shown if:

- Is Xenophile OR Has valid civic: **Empath**
- **None of these:**
  - Has valid civic: **Devouring Swarm**
  - Has valid civic: **Fanatic Purifiers**
- Is not Spiritualist
- **None of the following:**
  - **Target "current uprising":**
    - Has valid civic: **Determined Exterminator** OR Has valid civic: **Driven Assimilator**

### Effects

- Huge Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "current uprising":**
    - **Set Subject Of:**
      - Who: Root
      - Allow Instant Negotiation: **yes**
      - Preset: Protectorate
    - Apply opinion modifier *"opinion_disrespect_independence"* towards The root scope

## Option 7 of 9: INITIATE NETWORKING PROTOCOL

Button text key: `preftl.1115.network`

**Tooltip:** *The \[event_target:current_uprising.GetName\] will be integrated into the \[root.GetName\].* (key `preftl.1115.network.tooltip`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: at least 200
- **Resource Stockpile Compare:**
  - Resource: Unity
  - Value: at least 2000

### Shows if

The option is only shown if:

- Is a Machine Empire
- **None of the following:**
  - **Target "current uprising":**
    - Has valid civic: **Rogue Servitor**
- **Any one of:**
  - **All of:**
    - **Target "current uprising":**
      - Has valid civic: **Determined Exterminator**
    - Has valid civic: **Determined Exterminator**
  - **All of:**
    - **Target "current uprising":**
      - Has valid civic: **Driven Assimilator**
    - Has valid civic: **Driven Assimilator**
  - **All of:**
    - **Target "current uprising":**
      - **Not:** Has valid civic: **Determined Exterminator**
    - **Target "current uprising":**
      - **Not:** Has valid civic: **Driven Assimilator**

### Effects

- Gain Influence -200, Unity -2000
- ***Behind the scenes:***
  - **Target "current uprising":**
    - **Integrate Country Effect:**
      - Owner: Root

## Option 8 of 9: Prey...

Button text key: `TASTY`

### Shows if

The option is only shown if:

- Has valid civic: **Devouring Swarm**

## Option 9 of 9: Xeno scum.

Button text key: `SCUM`

### Shows if

The option is only shown if:

- Has valid civic: **Fanatic Purifiers**

## Triggered By (1)

Events that fire this event:

- [`preftl.1025`](https://www.stnewhorizons.org/ai/events/preftl.1025.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`preftl.1025`](https://www.stnewhorizons.org/ai/events/preftl.1025.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`preftl.1025`](https://www.stnewhorizons.org/ai/events/preftl.1025.md)
- depth 1: [Successful Robotic Uprising](https://www.stnewhorizons.org/ai/events/preftl.1110.md) (`preftl.1110`)
- depth 1: [\[event_target:current_uprising.GetName\]](https://www.stnewhorizons.org/ai/events/preftl.1115.md) (`preftl.1115`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
