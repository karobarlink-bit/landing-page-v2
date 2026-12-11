import { defineQuery } from 'next-sanity';

// GROQ queries for Articlenama. Projections resolve references and image
// metadata up front, so the adapter receives everything in one shape.

const IMAGE = /* groq */ `
  alt,
  credit,
  hotspot,
  crop,
  "asset": asset->{ _id, url, "width": metadata.dimensions.width, "height": metadata.dimensions.height, "lqip": metadata.lqip }
`;

const CONTENT = /* groq */ `{
  title,
  dek,
  body[]{
    ...,
    _type == "bodyImage" => { image{ ${IMAGE} } },
    _type == "gallery" => { images[]{ ${IMAGE} } },
    _type == "video" => { "fileUrl": file.asset->url, "posterUrl": poster.asset->url }
  }
}`;

const CATEGORY = /* groq */ `{ "id": slug.current, label, description, icon, gradient }`;

export const ARTICLES_QUERY = defineQuery(`
  *[_type == "article" && defined(slug.current) && defined(en.title)] | order(publishedAt desc, _createdAt desc) {
    _id,
    "slug": slug.current,
    format,
    publishedAt,
    updatedAt,
    tags,
    "category": category->${CATEGORY},
    "author": author->{ "id": _id, name, role, bio, tone },
    cover{ ${IMAGE} },
    "en": en${CONTENT},
    "ur": ur${CONTENT}
  }
`);

export const CATEGORIES_QUERY = defineQuery(`
  *[_type == "category" && defined(slug.current)] | order(order asc, label.en asc) ${CATEGORY}
`);

export const SETTINGS_QUERY = defineQuery(`
  *[_id == "articlenamaSettings"][0]{ "featuredSlug": featured->slug.current }
`);

// Expert Network. Only the fields the cards and filters need.
export const EXPERTS_QUERY = defineQuery(`
  *[_type == "expert" && defined(slug.current) && defined(name)] | order(coalesce(order, 999) asc, name asc) {
    _id,
    "slug": slug.current,
    name,
    headline,
    domain,
    city,
    experienceYears,
    specialisations,
    skills,
    tools,
    "photoUrl": photo.asset->url,
    isCore
  }
`);

// One profile. Slugs are listed separately for static generation.
export const EXPERT_QUERY = defineQuery(`
  *[_type == "expert" && slug.current == $slug && defined(name)][0] {
    _id,
    "slug": slug.current,
    name,
    headline,
    domain,
    summary,
    city,
    country,
    experienceYears,
    experienceAsOf,
    specialisations,
    services,
    skills,
    roles,
    tools,
    sectors,
    highlights,
    countries,
    education,
    certifications,
    languages,
    deliveryModes,
    portfolioUrl,
    "photoUrl": photo.asset->url,
    isCore
  }
`);
