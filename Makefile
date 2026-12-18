.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1985 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1985 demo
grafico:
	./bin/ara1985 grafico assets/grafico.svg
serve:
	./bin/ara1985 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1985 grafico /tmp/ara1985-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1985-grafico-check.svg
	./bin/ara1985 demo > /dev/null
	./bin/ara1985 recipe exemplo/recipe.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
