export const POSTS_QUERY = `*[_type == "post" && (language == "en" || !defined(language))] | order(publishedAt desc){
  ...coalesce(
    *[_type == "translation.metadata" && references(^._id)][0].translations[_key == $locale].value->{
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
    {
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
    }
  )
}`;

export const POST_QUERY = `*[_type == "post" && slug.current == $slug && (language == $locale || (!defined(language) && $locale == "en"))][0]{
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
  },
  "translations": *[_type == "translation.metadata" && references(^._id)][0].translations[]{
    "language": _key,
    "slug": value->slug.current
  }
}`;

export const RELATED_POSTS_QUERY = `*[_type == "post" && (language == "en" || !defined(language)) && slug.current != $slug] | order(publishedAt desc)[0...3]{
  ...coalesce(
    *[_type == "translation.metadata" && references(^._id)][0].translations[_key == $locale].value->{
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
    {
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
    }
  )
}`;