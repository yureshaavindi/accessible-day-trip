export const destinations = [
  {
    id: 'galle-fort', name: 'Galle Fort', region: 'Southern Province', type: 'Heritage',
    image: 'https://images.unsplash.com/photo-1586613832398-d7c9b5f2fa0a?auto=format&fit=crop&w=1200&q=80',
    short: 'A living coastal fort with ramped streets, museums and calm ocean views.',
    access: ['Step-free entry', 'Accessible toilets'], rating: 4.8, bestFor: 'Heritage & coast',
    facilities: ['Step-free entry at main gate', 'Accessible toilet at visitor centre', 'Seating at ramped viewpoints'],
    services: ['Nearby pharmacy', 'Accessible café seating', 'Wheelchair-friendly tuk-tuk pickup point'],
    transport: 'Train to Galle, then a short accessible taxi ride. Confirm vehicle type before travel.',
    source: 'Sri Lanka Tourism · venue information should be confirmed before travel.'
  },
  {
    id: 'udawalawe', name: 'Udawalawe Elephant Transit Home', region: 'Sabaragamuwa', type: 'Wildlife',
    image: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=1200&q=80',
    short: 'A memorable wildlife stop with a viewing platform and nearby nature experiences.',
    access: ['Level viewing platform', 'Reserved parking'], rating: 4.7, bestFor: 'Nature & wildlife',
    facilities: ['Level viewing platform (reported)', 'Reserved parking near entrance', 'Rest area'],
    services: ['Guided tour desks', 'Nearby refreshments', 'Medical support in Embilipitiya'],
    transport: 'Private car or pre-arranged accessible transfer recommended; roads can be uneven.',
    source: 'Department of Wildlife Conservation · verify current access on booking.'
  },
  {
    id: 'kandy-lake', name: 'Kandy Lake & Cultural Walk', region: 'Central Province', type: 'Culture',
    image: 'https://images.unsplash.com/photo-1588598198321-9735fd524d0c?auto=format&fit=crop&w=1200&q=80',
    short: 'A gentle city escape pairing lakeside views with cultural landmarks and cafés.',
    access: ['Rest stops', 'Accessible café options'], rating: 4.6, bestFor: 'Culture & city',
    facilities: ['Rest stops along lake edge', 'Flat access at selected sites', 'Accessible café options nearby'],
    services: ['Pharmacy within city centre', 'Taxi pickup points', 'Public seating'],
    transport: 'Train to Kandy, then taxi. The lake path varies; ask for the flattest section.',
    source: 'Local visitor information · accessibility varies by route and weather.'
  },
  {
    id: 'negombo-lagoon', name: 'Negombo Lagoon Escape', region: 'Western Province', type: 'Coast',
    image: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1200&q=80',
    short: 'A relaxed lagoon-side day with seafood, sunsets and low-key coastal scenery.',
    access: ['Ground-level dining', 'Access varies by operator'], rating: 4.4, bestFor: 'Relaxed coast',
    facilities: ['Ground-level dining at selected venues', 'Accessible washroom at partner venue', 'Shaded seating'],
    services: ['Seafood restaurants', 'Nearby clinic', 'Pre-booked accessible transfer'],
    transport: 'Short taxi ride from the airport or train station. Boat access must be confirmed with operator.',
    source: 'Partner venue information · boat accessibility is not guaranteed.'
  },
  {
    id: 'horton-plains', name: 'Horton Plains Viewpoint', region: 'Central Province', type: 'Nature',
    image: 'https://images.unsplash.com/photo-1588598198321-9735fd524d0c?auto=format&fit=crop&w=1200&q=80',
    short: 'Cool highland air and dramatic views, with a short accessible lookout option.',
    access: ['Accessible lookout (reported)', 'Rest areas'], rating: 4.3, bestFor: 'Cool climate & views',
    facilities: ['Accessible lookout (reported)', 'Rest areas at selected points', 'Visitor information desk'],
    services: ['Refreshments at entrance', 'First-aid support', 'Guided transfers'],
    transport: 'Early pre-arranged transfer is recommended; terrain and weather can change quickly.',
    source: 'Park visitor information · confirm trail conditions before departure.'
  }
];

export const recommendationReasons = {
  'galle-fort': 'Flat heritage routes and nearby services suit an easy-paced cultural day.',
  udawalawe: 'A calm viewing experience pairs well with nature interests and reserved parking.',
  'kandy-lake': 'Rest stops and flexible city transport make this a good gentle culture option.',
  'negombo-lagoon': 'Ground-level dining and a short transfer create a relaxed coastal itinerary.',
  'horton-plains': 'A cool highland setting with a shorter lookout option matches a scenic day out.'
};
