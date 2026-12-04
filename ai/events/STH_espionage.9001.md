# Counter-Intelligence Alert

- **Type:** Event
- **ID:** `STH_espionage.9001`
- **Listed in:** [Events > STH_espionage](https://www.stnewhorizons.org/ai/events/groups/sth-espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage&selectedEvent=STH_espionage.9001](https://www.stnewhorizons.org/events.html?namespace=STH_espionage&selectedEvent=STH_espionage.9001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage` (faction: generic, category: misc, 10 events)
- **Title:** Counter-Intelligence Alert (text key `STH_espionage.9001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_genericEspionage` ([image](https://www.stnewhorizons.org/pictures/genericEspionage.webp))
- **Source file:** `STH_espionage.txt`

## Description

Counter-intelligence has isolated a live \[event_target:sth_detected_spy_country.GetAdj\] network operating inside the \[Root.GetName\]. Its handlers have not yet realised that their channels have been traced. We have a narrow window to make arrests, harden our strategic assets, turn their people, or use the evidence against them.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_counter_intel_response_recent"* is set
- **For any country where:**
  - **Not:** Is the same as The root scope
  - **Any Spynetwork:**
    - **Target:**
      - Is the same as The root scope
    - Is Spynetwork Level: more than 5

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_counter_intel_response_recent"* (720 days)
- **Pick a random country:**
  - **Where:**
    - **Not:** Is the same as The root scope
    - **Any Spynetwork:**
      - **Target:**
        - Is the same as The root scope
      - Is Spynetwork Level: more than 5
  - Remember this as target *"sth_detected_spy_country"*
- **Target "sth detected spy country":**
  - **Pick a random spy network:**
    - **Where:**
      - **Target:**
        - Is the same as The root scope
      - Is Spynetwork Level: more than 5
    - Remember this as target *"target_spynetwork"*

## Options (6)

1. Authorize a security sweep.
2. Harden strategic assets.
3. Seed controlled counter-signals.
4. Trace the handlers.
5. Turn an asset.
6. Expose their interference.

## Option 1 of 6: Authorize a security sweep.

Button text key: `STH_espionage.9001.a`

**Tooltip:** *Disrupts the hostile spy network and purges one exposed asset, if one can be identified.* (key `STH_espionage.9001.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - **Target "target spynetwork":**
      - **Any one of:**
        - Has Espionage Asset Manipulation: **yes**
        - Has Espionage Asset Sabotage: **yes**
        - Has Espionage Asset Subterfuge: **yes**
        - Has Espionage Asset Diplomacy: **yes**
        - Has Espionage Asset Economy: **yes**
        - Has Espionage Asset Government: **yes**
        - Has Espionage Asset Military: **yes**
        - Has Espionage Asset Technology: **yes**
  - **Then do:**
    - Espionage Sabotage Random Asset: **yes**
  - **Target "target spynetwork":**
    - Apply modifier **"Compromised Operative"** for 720 days
    - -20 Add Spy Network Level

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

## Option 2 of 6: Harden strategic assets.

Button text key: `STH_espionage.9001.b`

**Tooltip:** *For 2 years, increases Encryption, hostile operation difficulty, and hostile infiltration costs across our critical military and communications infrastructure at the expense of public confidence.* (key `STH_espionage.9001.b.tooltip`)

### Effects

- ***Behind the scenes:***
  - Apply modifier **"Strategic Asset Protection Protocols"** for 720 days
  - **Target "target spynetwork":**
    - Apply modifier **"Recent Arrests"** for 720 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

## Option 3 of 6: Seed controlled counter-signals.

Button text key: `STH_espionage.9001.c`

**Tooltip:** *Feeds false intelligence into the hostile network, slowing its growth and increasing its operation difficulty for 2 years.* (key `STH_espionage.9001.c.tooltip`)

### Effects

- ***Behind the scenes:***
  - **Target "target spynetwork":**
    - Apply modifier **"Compromised Informant"** for 720 days
    - -10 Add Spy Network Level

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

## Option 4 of 6: Trace the handlers.

Button text key: `STH_espionage.9001.d`

**Tooltip:** *Follows operational traffic back to the \[event_target:sth_detected_spy_country.GetName\] and grants Military Intel level 3 for 180 days, revealing their fleet deployments. Their network becomes suspicious for 1 year.* (key `STH_espionage.9001.d.tooltip`)

### Effects

- ***Behind the scenes:***
  - Gain 10 intel on Target "sth detected spy country"
  - **Add Intel Report:**
    - Category: Military
    - +3 Level
    - `days = 180`
    - Who: Event Target:Sth Detected Spy Country
  - **Target "target spynetwork":**
    - Apply modifier **"Security Alert"** for 360 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`

## Option 5 of 6: Turn an asset.

Button text key: `STH_espionage.9001.e`

**Tooltip:** *Requires a reciprocal spy network against the \[event_target:sth_detected_spy_country.GetName\]. Gains an asset in that network while a double agent slows and compromises their network for 2 years.* (key `STH_espionage.9001.e.tooltip`)

### Shows if

The option is only shown if:

- Requires Nemesis DLC
- **Any Spynetwork:**
  - **The owner:**
    - Is the same as The root scope
  - **Target:**
    - Is the same as Target "sth detected spy country"

### Effects

- ***Behind the scenes:***
  - **Target "target spynetwork":**
    - Apply modifier **"Turned Asset"** for 720 days
    - -10 Add Spy Network Level
  - **Pick a random spy network:**
    - **Where:**
      - **The owner:**
        - Is the same as The root scope
      - **Target:**
        - Is the same as Target "sth detected spy country"
    - **If the following is true:**
      - **Target:**
        - Is a Hive Mind
    - **Then do:**
      - Espionage Create Asset Hive: **yes**
    - **Otherwise, if:**
      - **Target:**
        - Is a Machine Empire
    - **Then do:**
      - Espionage Create Asset Machine: **yes**
    - **Otherwise:**
      - Espionage Create Asset Regular: **yes**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

## Option 6 of 6: Expose their interference.

Button text key: `STH_espionage.9001.f`

**Tooltip:** *Publicly reveals the \[event_target:sth_detected_spy_country.GetName\]'s intrusion. Our relations suffer a major opinion and trust penalty, while empires known to both of us lose opinion of them. A second exposure within 10 years establishes a pattern of interference and deepens those penalties. Shared Federation cohesion is reduced.* (key `STH_espionage.9001.f.tooltip`)

### Effects

- ***Behind the scenes:***
  - Apply opinion modifier *"sth_opinion_exposed_interference"* towards Target "sth detected spy country"
  - **Add Trust:**
    - Who: Event Target:Sth Detected Spy Country
    - `amount = -50`
  - **Target "sth detected spy country":**
    - **Add Trust:**
      - Who: Root
      - `amount = -50`
  - **For every country:**
    - **Where:**
      - **Not:** Is the same as The root scope
      - **Not:** Is the same as Target "sth detected spy country"
      - Has communications with The root scope
      - Has communications with Target "sth detected spy country"
    - Apply opinion modifier *"sth_opinion_public_interference"* towards Target "sth detected spy country"
  - **If the following is true:**
    - Country flag *"sth_pattern_of_interference"* is set
    - *@event_target = true*
    - `sth_detected_spy_country = true`
  - **Then do:**
    - Apply opinion modifier *"sth_opinion_pattern_of_interference"* towards Target "sth detected spy country"
    - **Add Trust:**
      - Who: Event Target:Sth Detected Spy Country
      - `amount = -25`
    - **Target "sth detected spy country":**
      - **Add Trust:**
        - Who: Root
        - `amount = -25`
    - **For every country:**
      - **Where:**
        - **Not:** Is the same as The root scope
        - **Not:** Is the same as Target "sth detected spy country"
        - Has communications with The root scope
        - Has communications with Target "sth detected spy country"
      - Apply opinion modifier *"sth_opinion_public_interference"* towards Target "sth detected spy country"
    - Trigger event [STH_espionage.9004](https://www.stnewhorizons.org/ai/events/STH_espionage.9004.md) after 1 days
  - Set country flag *"sth_pattern_of_interference"* (3600 days)
  - **If the following is true:**
    - Has Federation: **yes**
    - **Target "sth detected spy country":**
      - Has Federation: **yes**
      - **The federation:**
        - Is the same as The root scope -> The federation
  - **Then do:**
    - **The federation:**
      - -25 Add Cohesion
    - Trigger event [STH_espionage.9003](https://www.stnewhorizons.org/ai/events/STH_espionage.9003.md) after 1 days
  - **Target "sth detected spy country":**
    - Trigger event [STH_espionage.9002](https://www.stnewhorizons.org/ai/events/STH_espionage.9002.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

### Triggers events

- [Interference Exposed](https://www.stnewhorizons.org/ai/events/STH_espionage.9002.md) (`STH_espionage.9002`)
- [Federation Council Hearing](https://www.stnewhorizons.org/ai/events/STH_espionage.9003.md) (`STH_espionage.9003`)
- [Pattern of Interference](https://www.stnewhorizons.org/ai/events/STH_espionage.9004.md) (`STH_espionage.9004`)

### Flags set

`sth_pattern_of_interference`

## Triggers (3)

Events this event fires:

- [Interference Exposed](https://www.stnewhorizons.org/ai/events/STH_espionage.9002.md) (`STH_espionage.9002`) - from option 6
- [Federation Council Hearing](https://www.stnewhorizons.org/ai/events/STH_espionage.9003.md) (`STH_espionage.9003`) - from option 6
- [Pattern of Interference](https://www.stnewhorizons.org/ai/events/STH_espionage.9004.md) (`STH_espionage.9004`) - from option 6

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Counter-Intelligence Alert](https://www.stnewhorizons.org/ai/events/STH_espionage.9001.md) (`STH_espionage.9001`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Counter-Intelligence Alert](https://www.stnewhorizons.org/ai/events/STH_espionage.9001.md) (`STH_espionage.9001`) <- **this event**
- depth 1: [Interference Exposed](https://www.stnewhorizons.org/ai/events/STH_espionage.9002.md) (`STH_espionage.9002`)
- depth 1: [Federation Council Hearing](https://www.stnewhorizons.org/ai/events/STH_espionage.9003.md) (`STH_espionage.9003`)
- depth 1: [Pattern of Interference](https://www.stnewhorizons.org/ai/events/STH_espionage.9004.md) (`STH_espionage.9004`)

## Flags set by this event

`sth_counter_intel_response_recent`, `sth_pattern_of_interference`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
