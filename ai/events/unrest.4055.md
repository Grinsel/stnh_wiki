# Incoming Transmission

- **Type:** Event
- **ID:** `unrest.4055`
- **Listed in:** [Events > unrest](https://www.stnewhorizons.org/ai/events/groups/unrest.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=unrest&selectedEvent=unrest.4055](https://www.stnewhorizons.org/events.html?namespace=unrest&selectedEvent=unrest.4055)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `unrest` (faction: generic, category: misc, 13 events)
- **Title:** Incoming Transmission (text key `TRANSMISSION`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `unrest_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

Greetings! Our thoughts are being given dubious leadership by the \[revolt_situation.owner.GetName\]. We - the local thought patterns of \[revolt_situation.target.GetName\] - have reached the conclusion that our thought would better be led by the \[Root.GetName\]. Will you allow us to be absorbed into your entity?

**Condition** (this text is used if):

- Is a Hive Mind

## Description variant 2 of 4

Hello. We are the governing processors of colony designation \[revolt_situation.target.GetName\]. Our current operating system - the \[revolt_situation.owner.GetName\] - is not agreeable to our software and hardware. We wish to apply for integration into the \[Root.GetName\], with which we are quite obviously more compatible.

**Condition** (this text is used if):

- Is a Machine Empire

## Description variant 3 of 4

Greetings, \[Root.GetSpeciesName\]. I represent your persecuted brethren on \[revolt_situation.target.GetName\]. We are seeking to liberate ourselves from our oppressors, the \[revolt_situation.owner.GetName\], and have long held the view that we have more in common with your Empire than with them. If you will aid us, we would gladly pledge ourselves to you - though we are prepared to strike out by ourselves, if we must.

**Condition** (this text is used if):

- Is a regular empire
- **Target "revolt situation":**
  - **Not:** Has Situation Flag: Slave Revolt

## Description variant 4 of 4

Greetings, \[Root.GetRulerTitle\] \[Root.GetRulerName\]. We are freedom fighters - former slaves - from \[revolt_situation.target.GetName\]. We are seeking to liberate ourselves from our oppressors, the \[revolt_situation.owner.GetName\], and have long admired your egalitarian standards and yearned to belong to such an enlightened society. If you will aid us, we would gladly pledge ourselves to you - though we are prepared to strike out by ourselves, if we must.

**Condition** (this text is used if):

- Is a regular empire
- **Target "revolt situation":**
  - Has Situation Flag: Slave Revolt

## Options (2)

1. We will give you all the support we can.
2. We cannot - will not - help you.

## Option 1 of 2: We will give you all the support we can.

Button text key: `unrest.4055.A`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: at least 100

### Effects

- Medium Fixed Influence Cost: **yes**
- **If the following is true:**
  - Target "revolt situation" exists
- **Then do:**
  - *If their revolt is successful, \[revolt_situation.target.GetName\] will be absorbed into the \[Root.GetName\]. This may be considered an act of war.*
  - **Target "revolt situation.owner":**
    - Apply opinion modifier *"interfering_revolt_support"* towards The root scope
  - ***Behind the scenes:***
    - Set country flag *"revolt_joiner_empire\_"*
    - *@event_target = true*
    - `revolt_situation = true`
    - **Target "revolt situation":**
      - Trigger event [unrest.4060](https://www.stnewhorizons.org/ai/events/unrest.4060.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Flags set

`revolt_joiner_empire_`

## Option 2 of 2: We cannot - will not - help you.

Button text key: `unrest.4055.B`

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - Target "revolt situation" exists
    - Target "rebellion species" exists
  - **Then do:**
    - Ask Empire If They Want This Revolt: **yes**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

## Flags set by this event

`revolt_joiner_empire_`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
