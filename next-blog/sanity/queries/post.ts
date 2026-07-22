export const POSTS_QUERY = `*[_type == "post" && (language == "en" || !defined(language) || !(_id in *[_type == "translation.metadata"].translations[].value._ref))] | order(publishedAt desc){
  _id,
  "translation": *[_type == "translation.metadata" && (references(^._id) || references(string::split(^._id, "drafts.")[1]) || references("drafts." + ^._id))][0].translations[language == $locale || _key == $locale][0].value->{
    _id,
    title,
    description,
    image,
    "slug": slug.current,
    language,
    publishedAt,
    author->{
      name,
      bio,
      image
    }
  },
  title,
  description,
  image,
  "slug": slug.current,
  language,
  publishedAt,
  author->{
    name,
    bio,
    image
  }
} | {
  "_id": coalesce(translation._id, _id),
  "title": coalesce(translation.title, title),
  "description": coalesce(translation.description, description),
  "image": coalesce(translation.image, image),
  "slug": coalesce(translation.slug, slug),
  "language": coalesce(translation.language, language, "en"),
  "publishedAt": coalesce(translation.publishedAt, publishedAt),
  "author": coalesce(translation.author, author)
}`;

export const POST_QUERY = `*[_type == "post" && slug.current == $slug && (language == $locale || language == "en" || !defined(language))] | order(select(language == $locale => 0, 1))[0]{
  "base": *,
  "translation": *[_type == "translation.metadata" && (references(^._id) || references(string::split(^._id, "drafts.")[1]) || references("drafts." + ^._id))][0].translations[language == $locale || _key == $locale][0].value->{
    _id,
    title,
    description,
    image,
    "slug": slug.current,
    language,
    publishedAt,
    author->{
      name,
      bio,
      image
    }
  },
  "translations": *[_type == "translation.metadata" && (references(^._id) || references(string::split(^._id, "drafts.")[1]) || references("drafts." + ^._id))][0].translations[]{
    "language": coalesce(language, _key),
    "slug": coalesce(value->slug.current, ^.slug.current)
  }
} | {
  "_id": coalesce(translation._id, base._id),
  "title": coalesce(translation.title, base.title),
  "description": coalesce(translation.description, base.description),
  "image": coalesce(translation.image, base.image),
  "slug": coalesce(translation.slug, base.slug.current),
  "language": coalesce(translation.language, base.language, "en"),
  "publishedAt": coalesce(translation.publishedAt, base.publishedAt),
  "author": coalesce(translation.author, base.author->{ name, bio, image }),
  "translations": translations
}`;

export const RELATED_POSTS_QUERY = `*[_type == "post" && slug.current != $slug && (language == "en" || !defined(language) || !(_id in *[_type == "translation.metadata"].translations[].value._ref))] | order(publishedAt desc)[0...3]{
  _id,
  "translation": *[_type == "translation.metadata" && (references(^._id) || references(string::split(^._id, "drafts.")[1]) || references("drafts." + ^._id))][0].translations[language == $locale || _key == $locale][0].value->{
    _id,
    title,
    description,
    image,
    "slug": slug.current,
    language,
    publishedAt,
    author->{
      name,
      image
    }
  },
  title,
  description,
  image,
  "slug": slug.current,
  language,
  publishedAt,
  author->{
    name,
    image
  }
} | {
  "_id": coalesce(translation._id, _id),
  "title": coalesce(translation.title, title),
  "description": coalesce(translation.description, description),
  "image": coalesce(translation.image, image),
  "slug": coalesce(translation.slug, slug),
  "language": coalesce(translation.language, language, "en"),
  "publishedAt": coalesce(translation.publishedAt, publishedAt),
  "author": coalesce(translation.author, author)
}`;