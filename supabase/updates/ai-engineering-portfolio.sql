-- Run manually in the SQL Editor for an existing portfolio database.
-- The flagship project and its assets are bundled with the site.
begin;

update public.profiles
set professional_title = 'AI Engineer | Informatics Graduate',
    description = 'Portfolio of Galang Rakha Ahnanta, an AI Engineer and Informatics graduate working on LLM applications, retrieval-grounded AI systems, machine learning, and Python development.'
where id = 'primary';

update public.projects as project
set subtitle = edits.subtitle,
    summary = edits.summary,
    description = edits.description
from (values
  ('ta-guide-ai', 'Document-Grounded Question Answering for Thesis Guides', 'A thesis-guide assistant that combines semantic and BM25 search over a supplied PDF and returns Indonesian answers with page references.', 'A user-supplied thesis guide is chunked and indexed locally with embeddings in ChromaDB. The app combines semantic and BM25 retrieval, generates answers with Gemini, and returns PDF page references through FastAPI and Streamlit. An optional n8n workflow connects the API to WhatsApp.'),
  ('hoptima', 'Machine Learning-Based Property Recommendation System', 'A Bangkit Academy capstone that recommends Yogyakarta properties based on location, budget, and housing preferences.', 'A seven-member Bangkit Academy capstone across Machine Learning, Cloud Computing, and Mobile Development. Galang contributed to property data preparation, exploratory analysis, model development and evaluation, and application integration.')
) as edits (slug, subtitle, summary, description)
where project.slug = edits.slug;

update public.experiences as experience
set detail = edits.detail
from (values
  ('bangkit-academy', 'Completed the Machine Learning cohort and contributed to data preparation, model development, and evaluation for HOPTIMA, a seven-member capstone.'),
  ('sagasitas-training', 'Participated in AI training and completed practical coursework.')
) as edits (id, detail)
where experience.id = edits.id;

update public.education
set detail = 'Graduated in 2026 with a bachelor’s degree in Informatics.'
where id = 'upn-informatics';

create temporary table portfolio_branding_skills (
  id text primary key,
  category text not null,
  name text not null,
  sort_order integer not null,
  unique (category, name)
) on commit drop;

insert into pg_temp.portfolio_branding_skills (id, category, name, sort_order)
values
  ('skill-llm-applications', 'AI & Generative AI', 'LLM Applications', 1),
  ('skill-rag', 'AI & Generative AI', 'Retrieval-Augmented Generation', 2),
  ('skill-structured-outputs', 'AI & Generative AI', 'Structured Outputs', 3),
  ('skill-bm25-retrieval', 'AI & Generative AI', 'BM25 Retrieval', 4),
  ('skill-embeddings', 'AI & Generative AI', 'Embeddings', 5),
  ('skill-hybrid-retrieval', 'AI & Generative AI', 'Hybrid Retrieval', 6),
  ('skill-conversational-context', 'AI & Generative AI', 'Conversational Context', 7),
  ('skill-machine-learning', 'Machine Learning & Data', 'Machine Learning', 8),
  ('skill-tensorflow', 'Machine Learning & Data', 'TensorFlow', 9),
  ('skill-data-preprocessing', 'Machine Learning & Data', 'Data Preprocessing', 10),
  ('skill-data-analysis', 'Machine Learning & Data', 'Exploratory Data Analysis', 11),
  ('skill-recommendation-systems', 'Machine Learning & Data', 'Recommendation Systems', 12),
  ('skill-model-evaluation', 'Machine Learning & Data', 'Model Evaluation', 13),
  ('skill-sql', 'Machine Learning & Data', 'SQL', 14),
  ('skill-python', 'Software Engineering & Integration', 'Python', 15),
  ('skill-fastapi', 'Software Engineering & Integration', 'FastAPI', 16),
  ('skill-rest-apis', 'Software Engineering & Integration', 'REST APIs', 17),
  ('skill-pydantic', 'Software Engineering & Integration', 'Pydantic', 18),
  ('skill-streamlit', 'Software Engineering & Integration', 'Streamlit', 19),
  ('skill-pytest', 'Software Engineering & Integration', 'pytest', 20),
  ('skill-webhooks', 'Software Engineering & Integration', 'Webhooks', 21),
  ('skill-n8n', 'Software Engineering & Integration', 'n8n', 22),
  ('skill-git', 'Development Tools & Infrastructure', 'Git', 23),
  ('skill-github', 'Development Tools & Infrastructure', 'GitHub', 24),
  ('skill-docker', 'Development Tools & Infrastructure', 'Docker', 25),
  ('skill-chromadb', 'Development Tools & Infrastructure', 'ChromaDB', 26),
  ('skill-gemini-api', 'Development Tools & Infrastructure', 'Gemini API', 27),
  ('skill-ollama', 'Development Tools & Infrastructure', 'Ollama', 28);

-- Update the known skill IDs. If a matching category and name already belongs
-- to another row, preserve that row and hide the obsolete version below.
update public.skills as current_skill
set category = desired.category,
    name = desired.name,
    sort_order = desired.sort_order,
    is_published = true
from pg_temp.portfolio_branding_skills as desired
where current_skill.id = desired.id
  and not exists (
    select 1 from public.skills as other
    where (other.category, other.name) = (desired.category, desired.name)
      and other.id <> desired.id
  );

update public.skills as current_skill
set is_published = false
where current_skill.is_published
  and (
    current_skill.id in ('skill-langchain', 'skill-whatsapp-cloud-api', 'skill-caddy', 'skill-cloudflare-tunnel')
    or exists (
      select 1 from pg_temp.portfolio_branding_skills as desired
      where desired.id = current_skill.id
        and (desired.category, desired.name) <> (current_skill.category, current_skill.name)
    )
  );

insert into public.skills (id, category, name, sort_order, is_published)
select desired.id, desired.category, desired.name, desired.sort_order, true
from pg_temp.portfolio_branding_skills as desired
where not exists (select 1 from public.skills where id = desired.id)
on conflict (category, name) do nothing;

commit;
