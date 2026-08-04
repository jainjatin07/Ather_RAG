from langchain_core.prompts import ChatPromptTemplate

from rewriting.prompts import QUERY_REWRITE_PROMPT


class QueryRewriter:

    def __init__(self, llm):

        self.llm = llm

        self.prompt = ChatPromptTemplate.from_template(
            QUERY_REWRITE_PROMPT
        )

    def rewrite(
        self,
        query: str,
        conversation: str = ""
    ) -> str:

        # ---------------------------------------------
        # Basic validation
        # ---------------------------------------------

        if not query or not query.strip():
            return query

        # ---------------------------------------------
        # Build Prompt
        # ---------------------------------------------

        messages = self.prompt.format_messages(
            query=query.strip(),
            conversation=conversation
        )

        # ---------------------------------------------
        # Rewrite Query
        # ---------------------------------------------

        response = self.llm.invoke(messages)

        rewritten_query = response.content.strip()

        # ---------------------------------------------
        # Safety Fallback
        # ---------------------------------------------

        if not rewritten_query:
            return query.strip()

        return rewritten_query