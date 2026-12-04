# The Romulan Empire requires aid

- **Type:** Event
- **ID:** `STH_admonition.107`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.107](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.107)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** The Romulan Empire requires aid (text key `STH_admonition.107.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

Greeting \[romulan_nova_rescue_country.GetRulerTitle\] \[romulan_nova_rescue_country.GetRulerName\], I am \[romulan_star_empire.leader.GetName\] of the Romulan Star Empire. As you may now be aware the star Eisn has been facing difficulties, but what you may not know is that the star is on the verge of going Supernova. We require immediate aid to help evacuate our worlds and save countless lives. Whilst we may not have always been the best of terms, our people need you now, will you aid the Romulan Star Empire?

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_nova_rescue_country"* is set

## Options (5)

1. Please explain what is happening.
2. What do you require from us?
3. We will aid you in your time of need.
4. We cannot help you Romulan.
5. Haha! You deserve this fate Romulan scum.

## Option 1 of 5: Please explain what is happening.

Button text key: `STH_admonition.107.qa`

### Effects

- **Response text:** Our star is on the cusp of going prematurely Supernova , we do not know why, but our people need your help.
- *Dialog only - no gameplay effects*

## Option 2 of 5: What do you require from us?

Button text key: `STH_admonition.107.qb`

### Effects

- **Response text:** We need ships and lots of them, we cannot hope to evacuate our worlds without more ships.
- *Dialog only - no gameplay effects*

## Option 3 of 5: We will aid you in your time of need.

Button text key: `STH_admonition.107.a`

### Effects

- **Response text:** Thank you, the Romulan people are in your debt.
- Trigger event [STH_admonition.108](https://www.stnewhorizons.org/ai/events/STH_admonition.108.md) after 4 days (random delay up to 1 days)
- Gain Influence +1000, Unity +50

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Triggers events

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.108.md) (`STH_admonition.108`)

## Option 4 of 5: We cannot help you Romulan.

Button text key: `STH_admonition.107.b`

### Effects

- **Response text:** Then you condemn us to death.
- Trigger event [STH_admonition.109](https://www.stnewhorizons.org/ai/events/STH_admonition.109.md) after 4 days (random delay up to 1 days)
- Gain Influence -1000, Unity -50

### Triggers events

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.109.md) (`STH_admonition.109`)

## Option 5 of 5: Haha! You deserve this fate Romulan scum.

Button text key: `STH_admonition.107.c`

### Shows if

The option is only shown if:

- Country flag *"klingon_empire"* is set OR Country flag *"cardassian_union"* is set

### Effects

- **Response text:** When the Romulan Empires rises from the ashes of this disaster, you will be the first empire we target.
- Trigger event [STH_admonition.109](https://www.stnewhorizons.org/ai/events/STH_admonition.109.md) after 4 days (random delay up to 1 days)
- Gain Influence +100, Unity +10

### Triggers events

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.109.md) (`STH_admonition.109`)

## Triggers (2)

Events this event fires:

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.108.md) (`STH_admonition.108`) - from option 3
- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.109.md) (`STH_admonition.109`) - from option 4, option 5

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`) <- **this event**
- depth 1: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.108.md) (`STH_admonition.108`)
- depth 1: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.109.md) (`STH_admonition.109`)
- depth 2: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.110.md) (`STH_admonition.110`)
- depth 2: [`STH_admonition.112`](https://www.stnewhorizons.org/ai/events/STH_admonition.112.md)
- depth 2: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.148.md) (`STH_admonition.148`)
- depth 3: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.111.md) (`STH_admonition.111`)
- depth 3: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.113.md) (`STH_admonition.113`)
- depth 3: [Children of Revenge](https://www.stnewhorizons.org/ai/events/STH_admonition.149.md) (`STH_admonition.149`)
- depth 4: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.114.md) (`STH_admonition.114`)
- depth 4: [Supernova Refugee Crisis](https://www.stnewhorizons.org/ai/events/STH_admonition.155.md) (`STH_admonition.155`)
- depth 5: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.117.md) (`STH_admonition.117`)
- depth 5: [Synthetics Expert Resigns](https://www.stnewhorizons.org/ai/events/STH_admonition.152.md) (`STH_admonition.152`)
- depth 6: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.118.md) (`STH_admonition.118`)
- depth 7: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.115.md) (`STH_admonition.115`)
- depth 8: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.116.md) (`STH_admonition.116`)
- depth 9: [`STH_admonition.119`](https://www.stnewhorizons.org/ai/events/STH_admonition.119.md)
- depth 10: [Fleet ready for inspection](https://www.stnewhorizons.org/ai/events/STH_admonition.120.md) (`STH_admonition.120`)
- depth 11: [`STH_admonition.121`](https://www.stnewhorizons.org/ai/events/STH_admonition.121.md)
- depth 11: [Rescue Fleet](https://www.stnewhorizons.org/ai/events/STH_admonition.156.md) (`STH_admonition.156`)
- depth 6: [Children of \[romulan_nova_rescue_planet.GetName\] Aftermath](https://www.stnewhorizons.org/ai/events/STH_admonition.150.md) (`STH_admonition.150`)
- depth 7: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.129.md) (`STH_admonition.129`)
- depth 7: [Aid rendered to \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.145.md) (`STH_admonition.145`)
- depth 7: [Aid rendered to \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.146.md) (`STH_admonition.146`)
- depth 8: [`STH_admonition.128`](https://www.stnewhorizons.org/ai/events/STH_admonition.128.md)
- depth 8: [Major United Federation of Planet Reforms](https://www.stnewhorizons.org/ai/events/STH_admonition.130.md) (`STH_admonition.130`)
- depth 9: [Major policy shift in the United Federation of Planets](https://www.stnewhorizons.org/ai/events/STH_admonition.131.md) (`STH_admonition.131`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
