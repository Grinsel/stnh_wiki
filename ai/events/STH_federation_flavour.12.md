# Federation Membership

- **Type:** Event
- **ID:** `STH_federation_flavour.12`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.12](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.12)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Federation Membership (text key `STH_federation_flavour.12.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_federation_flavour_events.txt`

## Description (10 variants)

The event text has 10 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 10

As the diplomats working to integrate the Husnock into the Federation continue the process a theme continues to crop up, the Husnock military are insisting on adorining their uniforms with the ancient symbols of their clans, this would require an allowance from our uniform policy, but would smooth out some of the issues being raised.

**Condition** (this text is used if):

- **The source:**
  - Species class is **Humanoid**

## Description variant 2 of 10

The Bolian delegates involved with their integration into the Federation have approached us with a request, the Bolians are asking if they can continue to wear their ceremonial jewelry under their Starfleet uniforms, so long as it does not interfere with operational effectiveness.

**Condition** (this text is used if):

- **The source:**
  - Species class is **Humanoid**

## Description variant 3 of 10

Our diplomat services wish to discuss an important matter with us, the Rigellian Consortium are currently undergoing integration into the \[Root.GetName\], but are now raising an important matter, their military personnel in scope for transfer into Starfleet would like to make us aware that the facial marking and items that adorn their long hair carry cultural significance to them, and whilst it may not strictly adhere to the set uniform code, it is as much a part of them as their skin.

**Condition** (this text is used if):

- **The source:**
  - Species class is **Humanoid**

## Description variant 4 of 10

The \[From.GetName\] would like to be granted permission to continue to wear the headdresses that play a key part of their society and feel this is an important part of accepting a position within the Federation.

**Condition** (this text is used if):

- **The source:**
  - Species class is **Humanoid**

## Description variant 5 of 10

The \[From.GetName\] would like to be granted permission to continue to wear the head coverings, that play a key part of their society and feel this is an important part of accepting a position within the Federation.

**Condition** (this text is used if):

- **The source:**
  - Species class is **Humanoid**

## Description variant 6 of 10

The \[From.GetName\] would like to be granted permission to continue to wear their traditional facial decorations, which play a key part in their society and feel this is an important part of accepting a position within the Federation.

**Condition** (this text is used if):

- **The source:**
  - Species class is **Humanoid**

## Description variant 7 of 10

The \[From.GetName\] would like to be granted permission to continue to wear their traditional facial decorations, which play a key part in their society and feel this is an important part of accepting a position within the Federation.

**Condition** (this text is used if):

- **The source:**
  - Species class is **Humanoid**

## Description variant 8 of 10

The Antedians are asking if their serving crew and officers would be allowed to bring onboard a crate of vermicula, despite the likely objections and potential environmental concerns. They have promised to keep the creatures out of sight and within their own living spaces.

**Condition** (this text is used if):

- **The source:**
  - Species class is **Humanoid**

## Description variant 9 of 10

The process that the Tamarian's have had to undertake to join \[Root.GetName\] has been particularly challenging, the cultural and linguistic issues have made the early discussions a challenge, but both sides have made good progress. However, a new sticking point has arisen their leadership wishes for all Tamarian officers to be allowed to carry a small ceremonial dagger on their persons, these items are considered to be talismans.

**Condition** (this text is used if):

- **The source:**
  - Species class is **Humanoid**

## Description variant 10 of 10

The Talaxian sense of style is well known across the Delta Quadrant, now that they are looking to join the \[Root.GetName\] they are asking to bring a small piece of this style to the standard Federation undergarments. Allowing the request would provide a timely boost to the ongoing membership integration efforts.

**Condition** (this text is used if):

- **The source:**
  - Species class is **Humanoid**

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set
- **The source's source:**
  - Has Ufp Membership Situation Stage 3: **yes**
- **The source:**
  - **Not:** Country flag *"has_ufp_cultural_items_complete"* is set
  - Has Ufp Cultural Items: **yes**

## Options (2)

1. Accept the Request.
2. Reject the Request.

## Option 1 of 2: Accept the Request.

Button text key: `STH_federation_flavour.12.a`

### Effects

- **The source's source:**
  - +300 Add Situation Progress
- **The source:**
  - Set country flag *"has_ufp_cultural_items_complete"*

### Flags set

`has_ufp_cultural_items_complete`

## Option 2 of 2: Reject the Request.

Button text key: `STH_federation_flavour.12.b`

### Effects

- **The source's source:**
  - -300 Add Situation Progress
- Medium Large Fixed Unity Reward: **yes**
- **The source:**
  - Set country flag *"has_ufp_cultural_items_complete"*

### Flags set

`has_ufp_cultural_items_complete`

## Flags set by this event

`has_ufp_cultural_items_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
