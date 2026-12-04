# \[From.GetName\]

- **Type:** Event
- **ID:** `preftl.180`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.180](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.180)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** \[From.GetName\] (text key `preftl.180.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `from.capital_scope.solar_system`
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

Greetings. You have no doubt taken note of our ascent from humble beginnings, just as we have taken note of your Starbase orbiting our star. We understand that this $fleet_type_shipclass_starbase$ represents some hypothetical claim on this system.

We ask only that you relinquish this hold on our space, ceding the $fleet_type_shipclass_starbase$ to the beings who have called \[From.Capital.GetStarName\] home since time immemorial.

It is only just.

**Condition** (this text is used if):

- **The source:**
  - **Not:** Country flag *"knew_of_aliens"* is set

## Description variant 2 of 4

Hello again, we are now feeling ready to explore the cosmos and wish to do so on our own. We can't help taking note of your very permanent looking Starbase orbiting our star. We understand that this $fleet_type_shipclass_starbase$ represents some hypothetical claim on this system.

We ask only that you relinquish this hold on our space, ceding the $fleet_type_shipclass_starbase$ to the beings who have called \[From.Capital.GetStarName\] home since time immemorial.

It is only just.

**Condition** (this text is used if):

- **The source:**
  - Country flag *"knew_of_aliens"* is set

## Description variant 3 of 4

What?!

To reach the stars, and find you waiting for us... It almost defies belief. Tell us, how is it you freed yourselves? How is it you are here?

But first, we must ask that you cede control of this system to us. After all we have experienced, we have grown suspicious of space-faring societies. Even those with whom we share kinship.

## Description variant 4 of 4

Kin, we greet you warmly. Long have you watched over us, but now we are ready to stand on our own. As we share such deep bonds of kinship, no doubt you will wish to cede control of the system to us.

Hard was the road, and dark, but now let us turn boldly towards the light. The stars await.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Establish Communications No Message: From
- **Establish Contact:**
  - Who: From
  - Location: FROM.Capital Scope.Solar System

## Options (5)

1. Of course. It is only just.
2. A laughable demand from an immature civilization.
3. \<\< Organics identified. Communications terminated. \>\>
4. No
5. Xeno scum.

## Option 1 of 5: Of course. It is only just.

Button text key: `preftl.180.a`

**Tooltip:** *Cede the \[From.Capital.GetStarName\] Starbase to the \[From.GetName\] Borders Respected: \[From.GetName\] will hold a higher Opinion of \[Root.GetName\]* (key `preftl.180.a.tooltip`)

### Effects

- **If the following is true:**
  - Has **Fanatic Xenophobe** ethic OR Has **Xenophobe** ethic
- **Then do:**
  - Huge Fixed Influence Cost: **yes**
- **The root scope:**
  - **Set Truce:**
    - **Target:** from
    - Type: Guarantee
- ***Behind the scenes:***
  - **The source:**
    - **Set Truce:**
      - **Target:** root
      - Type: Guarantee
    - **The root scope -> The source:**
      - Stnh Achieve Ftl Effect: **yes**
    - **The capital planet -> The star system -> Starbase:**
      - Transfer ownership to: The root scope -> The source
    - Apply opinion modifier *"opinion_ceded_starbase"* towards The root scope

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x100)** if Is not homicidal

## Option 2 of 5: A laughable demand from an immature civilization.

Button text key: `preftl.180.b`

**Tooltip:** *Keep control of the \[From.Capital.GetStarName\] Starbase Borders Disrespected: \[From.GetName\] will hold a lower Opinion of \[Root.GetName\]* (key `preftl.180.b.tooltip`)

### Effects

- **If the following is true:**
  - Has **Fanatic Xenophile** ethic OR Has **Xenophile** ethic
- **Then do:**
  - Huge Fixed Influence Cost: **yes**
- **If the following is true:**
  - **From:**
    - Is a Hive Mind
  - Is not a Hive Mind
- **Then do:**
  - *We do not have the capablilties of housing a hivemind, all of their civilization would be extinquished if we were to do this.*
- **If the following is true:**
  - **The source:**
    - Is not a Hive Mind
  - **All of:**
    - Is a Gestalt Consciousness
    - **None of these:**
      - Has valid civic: **Rogue Servitor**
      - Has valid civic: **Driven Assimilator**
- **Then do:**
  - *We do not have the capablilties to house individuals, all of their people would be enslaved if we were to do this.*
- ***Behind the scenes:***
  - **The source:**
    - **The root scope -> The source:**
      - Stnh Achieve Ftl Effect: **yes**
    - Apply opinion modifier *"opinion_not_ceded_starbase"* towards The root scope

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x100)** if Is homicidal

## Option 3 of 5: \<\< Organics identified. Communications terminated. \>\>

Button text key: `EXTERMINATE`

### Shows if

The option is only shown if:

- Has valid civic: **Determined Exterminator** OR Is an Assimilator empire OR Is Undine Empire:

### Effects

- **The source -> The capital planet:**
  - Transfer ownership to: The root scope
  - Apply modifier **"Stellar Culture Shock"** for 3600 days

## Option 4 of 5: No

Button text key: `NO`

## Option 5 of 5: Xeno scum.

Button text key: `SCUM`

## Triggered By (2)

Events that fire this event:

- [`preftl.1099`](https://www.stnewhorizons.org/ai/events/preftl.1099.md) - via its own effects (not a specific option)
- [The Space Age](https://www.stnewhorizons.org/ai/events/preftl.1100.md) (`preftl.1100`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 30 events linked by triggering. Chain start: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md)
- depth 1: [`preftl.1099`](https://www.stnewhorizons.org/ai/events/preftl.1099.md)
- depth 2: [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/preftl.180.md) (`preftl.180`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
