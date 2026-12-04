# Incoming Transmission

- **Type:** Event
- **ID:** `STH_synthetics.29`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.29](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.29)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** Incoming Transmission (text key `STH_synthetics.29.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `root.capital_scope`
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description

Greetings \[envoy_name_1.GetName\], you are speaking with \[romulan_star_empire.GetRulerTitle\] \[romulan_star_empire.GetRulerName\], I am aware that you wish to gain access to the Borg Artifact within our space. Please do tell me why we should allow your small little ship access within our borders. No doubt they wish to see something better than what they can see now, but this is no incentive to us.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Envoy
  - Remember this as target *"envoy_name_1"*

## Options (5)

1. What will it take to gain access?
2. Offer Latinum.
3. Offer Energy.
4. Offer Dilithium.
5. Let us in or we shall make you regret it.

## Option 1 of 5: What will it take to gain access?

Button text key: `STH_synthetics.29.a`

### Effects

- **Response text:** Offer us something which we cannot refuse \[envoy_name_1.GetName\] and do not waste our time.
- *Dialog only - no gameplay effects*

## Option 2 of 5: Offer Latinum.

Button text key: `STH_synthetics.29.b`

### Effects

- **Response text:** We shall review your offer.
- Medium Fixed Latinum Cost: **yes**
- ***Behind the scenes:***
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"romulan_star_empire"* is set
      - Is AI-controlled
  - **Then do:**
    - Trigger event [STH_synthetics.31](https://www.stnewhorizons.org/ai/events/STH_synthetics.31.md) after 2 days
  - **Otherwise:**
    - **Target "romulan star empire":**
      - Trigger event [STH_synthetics.30](https://www.stnewhorizons.org/ai/events/STH_synthetics.30.md)

### Triggers events

- [The Impossible Box](https://www.stnewhorizons.org/ai/events/STH_synthetics.30.md) (`STH_synthetics.30`)
- [The Impossible Box](https://www.stnewhorizons.org/ai/events/STH_synthetics.31.md) (`STH_synthetics.31`)

## Option 3 of 5: Offer Energy.

Button text key: `STH_synthetics.29.c`

### Effects

- **Response text:** We will let you know if this is sufficient in short order.
- Large Fixed Energy Cost: **yes**
- ***Behind the scenes:***
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"romulan_star_empire"* is set
      - Is AI-controlled
  - **Then do:**
    - Trigger event [STH_synthetics.31](https://www.stnewhorizons.org/ai/events/STH_synthetics.31.md) after 2 days
  - **Otherwise:**
    - **Target "romulan star empire":**
      - Trigger event [STH_synthetics.30](https://www.stnewhorizons.org/ai/events/STH_synthetics.30.md)

### Triggers events

- [The Impossible Box](https://www.stnewhorizons.org/ai/events/STH_synthetics.30.md) (`STH_synthetics.30`)
- [The Impossible Box](https://www.stnewhorizons.org/ai/events/STH_synthetics.31.md) (`STH_synthetics.31`)

## Option 4 of 5: Offer Dilithium.

Button text key: `STH_synthetics.29.d`

### Effects

- **Response text:** You will have our reply shortly.
- Small Fixed Dilithium Cost: **yes**
- ***Behind the scenes:***
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"romulan_star_empire"* is set
      - Is AI-controlled
  - **Then do:**
    - Trigger event [STH_synthetics.31](https://www.stnewhorizons.org/ai/events/STH_synthetics.31.md) after 2 days
  - **Otherwise:**
    - **Target "romulan star empire":**
      - Trigger event [STH_synthetics.30](https://www.stnewhorizons.org/ai/events/STH_synthetics.30.md)

### Triggers events

- [The Impossible Box](https://www.stnewhorizons.org/ai/events/STH_synthetics.30.md) (`STH_synthetics.30`)
- [The Impossible Box](https://www.stnewhorizons.org/ai/events/STH_synthetics.31.md) (`STH_synthetics.31`)

## Option 5 of 5: Let us in or we shall make you regret it.

Button text key: `STH_synthetics.29.e`

### Shows if

The option is only shown if:

- Relative power: \[{"who":"event_target:romulan_star_empire"},{"value":{"\>":"superior"}}\]

### Effects

- **Response text:** Your threats do not impress us, but let us think on your words.
- ***Behind the scenes:***
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"romulan_star_empire"* is set
      - Is AI-controlled
  - **Then do:**
    - Trigger event [STH_synthetics.31](https://www.stnewhorizons.org/ai/events/STH_synthetics.31.md) after 2 days
  - **Otherwise:**
    - **Target "romulan star empire":**
      - Trigger event [STH_synthetics.30](https://www.stnewhorizons.org/ai/events/STH_synthetics.30.md)
      - Apply opinion modifier *"opinion_insult"* towards The root scope

### Triggers events

- [The Impossible Box](https://www.stnewhorizons.org/ai/events/STH_synthetics.30.md) (`STH_synthetics.30`)
- [The Impossible Box](https://www.stnewhorizons.org/ai/events/STH_synthetics.31.md) (`STH_synthetics.31`)

## Triggered By (1)

Events that fire this event:

- [The Impossible Box](https://www.stnewhorizons.org/ai/events/STH_synthetics.28.md) (`STH_synthetics.28`) - via option 1 "Contact the Romulans."

## Triggers (2)

Events this event fires:

- [The Impossible Box](https://www.stnewhorizons.org/ai/events/STH_synthetics.30.md) (`STH_synthetics.30`) - from option 2, option 3, option 4, option 5
- [The Impossible Box](https://www.stnewhorizons.org/ai/events/STH_synthetics.31.md) (`STH_synthetics.31`) - from option 2, option 3, option 4, option 5

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [La Sirena victorious](https://www.stnewhorizons.org/ai/events/STH_synthetics.25.md) (`STH_synthetics.25`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [La Sirena victorious](https://www.stnewhorizons.org/ai/events/STH_synthetics.25.md) (`STH_synthetics.25`)
- depth 1: [`STH_synthetics.26`](https://www.stnewhorizons.org/ai/events/STH_synthetics.26.md)
- depth 2: [The Impossible Box](https://www.stnewhorizons.org/ai/events/STH_synthetics.28.md) (`STH_synthetics.28`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_synthetics.29.md) (`STH_synthetics.29`) <- **this event**
- depth 4: [The Impossible Box](https://www.stnewhorizons.org/ai/events/STH_synthetics.30.md) (`STH_synthetics.30`)
- depth 4: [The Impossible Box](https://www.stnewhorizons.org/ai/events/STH_synthetics.31.md) (`STH_synthetics.31`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
