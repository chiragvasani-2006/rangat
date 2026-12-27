# Firestore schema

## orders/{orderId}
orderNo, category, tier, priceAtOrder:number, customerName, phone, email?, occasionDate, notes,
status: new|confirmed|collecting|designing|review|delivered|cancelled,
paymentStatus: unpaid|advance|paid, revisionsUsed:number, siteId?, consentAt, createdAt, updatedAt

## sites/{siteId}
slug, orderId, category, tier, templateId, status: draft|published|expired,
theme{color}, title, people[{name,role}], eventDate, passcodeHash?,
blocks[{type, enabled, order, data}], musicPath?, publishedAt?, expiresAt, updatedAt
Never store the buyer's phone or email here.

## sites/{siteId}/media/{mediaId}
kind: image|video|audio, path, caption?, width?, height?, order, createdAt

## slugs/{slug}
siteId   (created in a transaction so two sites cannot share a name)

## enquiries/{id}
name, phone, message, status: new|replied, createdAt

## counters/orders
next:number   (order numbers like RG-0001, set in a transaction)

## testimonials/{id}
name, text, occasion, approved:boolean, consentAt

## Indexes
orders(status, createdAt desc); sites(status, expiresAt)

## Security rules (Firestore and Storage)
Deny all client read and write: `allow read, write: if false;`
The server (Admin SDK) does all access. Admin = Firebase Auth custom claim admin:true.

## Block data (discriminated union on type)
hero{heading,subheading?,photoId?} couple{a,b,aboutA?,aboutB?} countdown{target} counter{since}
message{title?,body} gallery{mediaIds[]} story{chapters[{title,body,photoId?}]}
timeline{items[{date,title,body?}]} events{items[{name,start,venue,address?,mapUrl?}]}
map{venue,mapUrl} video{mediaIds[]} music{mediaId,title?} surprise{buttonLabel,reveal}
gift{reveals[]} letters{items[{title,body}]} qr{} share{text}
Dates are ISO strings with time zone +05:30.
