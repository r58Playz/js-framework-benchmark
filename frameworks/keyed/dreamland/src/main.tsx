import { createDelegate, type Component, type ComponentInstance, type Delegate } from "dreamland/core";

let id = 1;

let adjectives = ["pretty", "large", "big", "small", "tall", "short", "long", "handsome", "plain", "quaint", "clean", "elegant", "easy", "angry", "crazy", "helpful", "mushy", "odd", "unsightly", "adorable", "important", "inexpensive", "cheap", "expensive", "fancy"]; // prettier-ignore
let colors = ["red", "yellow", "blue", "green", "pink", "brown", "purple", "brown", "white", "black", "orange"]; // prettier-ignore
let nouns = ["table", "chair", "house", "bbq", "desk", "car", "pony", "cookie", "sandwich", "burger", "pizza", "mouse", "keyboard"]; // prettier-ignore
let _random = (max: number) => Math.round(Math.random() * 1000) % max;

let Button: Component<{ id: string, text: string, "on:click": () => void }> = function() {
	return (
		<div class="col-sm-6 smallpad">
			<button id={this.id} class="btn btn-primary btn-block" type="button" on:click={this["on:click"]}>
				{this.text}
			</button>
		</div>
	)
}

let Row: Component<{ id: number, name: string, selectedId: number, remove: Delegate<number> }> = function() {
	return (
		<tr class:danger={use(this.selectedId).map(x => x === this.id)}>
			<td class="col-md-1">{use(this.id)}</td>
			<td class="col-md-4">
				<a on:click={() => this.selectedId = this.id}>{use(this.name)}</a>
			</td>
			<td class="col-md-1">
				<a on:click={() => this.remove(this.id)}>
					<span class="glyphicon glyphicon-remove" aria-hidden="true" />
				</a>
			</td>
			<td class="col-md-6" />
		</tr>
	)
}

let App: Component<{}, { data: ComponentInstance<typeof Row>[], selected: number }> = function() {
	this.selected = -1;
	this.data = [];

	let remove = createDelegate<number>();
	remove.listen(id => {
		this.data = this.data.filter(x => x.$.state.id !== id);
	});

	let data = (count: number) => {
		let data = Array.from(Array(count), () => adjectives[_random(adjectives.length)] + " " + colors[_random(colors.length)] + " " + nouns[_random(nouns.length)]);
		return data.map(x => <Row id={id++} name={x} selectedId={use(this.selected)} remove={remove} /> as ComponentInstance<typeof Row>);
	}

	let update = () => {
		let data = [...this.data];
		for (let i = 0; i < data.length; i += 10)
			data[i].$.state.name += " !!!";
		this.data = data;
	}

	let swap = () => {
		let data = [...this.data];
		if (data.length > 998) {
			let item = data[1];
			data[1] = data[998];
			data[998] = item;
			this.data = data;
		}
	}

	return (
		<div id="main">
			<div class="container">
				<div class="jumbotron">
					<div class="row">
						<div class="col-md-6">
							<h1>dreamland</h1>
						</div>
						<div class="col-md-6">
							<div class="row">
								<Button id="run" text="Create 1,000 rows" on:click={() => this.data = data(1000)} />
								<Button id="runlots" text="Create 10,000 rows" on:click={() => this.data = data(10000)} />
								<Button id="add" text="Append 1,000 rows" on:click={() => this.data = [...this.data, ...data(1000)]} />
								<Button id="update" text="Update every 10th row" on:click={update} />
								<Button id="clear" text="Clear" on:click={() => this.data = []} />
								<Button id="swaprows" text="Swap Rows" on:click={swap} />
							</div>
						</div>
					</div>
				</div>
				<table class="table table-hover table-striped test-data">
					<tbody>
						{use(this.data)}
					</tbody>
				</table>
			</div>
		</div>
	)
}

document.querySelector("#main")?.replaceWith(<App />);
