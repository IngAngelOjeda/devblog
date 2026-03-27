package com.devblog.model;

import com.fasterxml.jackson.core.JsonParser;
import com.fasterxml.jackson.core.JsonToken;
import com.fasterxml.jackson.databind.DeserializationContext;
import com.fasterxml.jackson.databind.deser.std.StdDeserializer;

import java.io.IOException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

public class TagListDeserializer extends StdDeserializer<List<String>> {

    public TagListDeserializer() {
        super(List.class);
    }

    @Override
    public List<String> deserialize(JsonParser p, DeserializationContext ctxt) throws IOException {
        if (p.currentToken() == JsonToken.START_ARRAY) {
            List<String> tags = new ArrayList<>();
            while (p.nextToken() != JsonToken.END_ARRAY) {
                tags.add(p.getText());
            }
            return tags;
        } else {
            // /articles/{id} devuelve "javascript, webdev, node"
            String value = p.getText();
            if (value == null || value.isBlank()) return new ArrayList<>();
            return Arrays.stream(value.split(","))
                    .map(String::trim)
                    .filter(s -> !s.isEmpty())
                    .collect(Collectors.toList());
        }
    }
}
